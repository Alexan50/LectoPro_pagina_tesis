const express       = require('express');
const Groq          = require('groq-sdk').default;
const { protect }   = require('../middleware/auth');
const Document      = require('../models/Document');
const { sequelize } = require('../config/db');
const router        = express.Router();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// POST /api/llm/analizar
router.post('/analizar', protect, async (req, res) => {
  try {
    const { texto, titulo } = req.body;
    if (!texto) return res.status(400).json({ message: 'Texto requerido' });

    const prompt = `Analiza el siguiente texto académico y devuelve un JSON con esta estructura exacta:
{
  "resumen": "resumen general en 3-5 oraciones",
  "ideas_principales": [
    { "texto": "fragmento exacto del texto original", "posicion": 0 }
  ],
  "ideas_secundarias": [
    { "texto": "fragmento exacto del texto original", "posicion": 0 }
  ],
  "conceptos_clave": [
    { "texto": "término o frase clave exacta", "posicion": 0 }
  ]
}
IMPORTANTE: Los textos deben ser fragmentos EXACTOS del texto para poder subrayarlos.
Responde SOLO con el JSON, sin texto adicional.

TEXTO:
${texto}`;

    const completion = await groq.chat.completions.create({
      model:      'llama-3.3-70b-versatile',
      max_tokens: 2000,
      messages:   [{ role: 'user', content: prompt }]
    });

    const raw      = completion.choices[0].message.content.replace(/```json|```/g, '').trim();
    const analisis = JSON.parse(raw);

    // Guardar documento
    const doc = await Document.create({
      usuario_id: req.user.id,
      titulo:     titulo || 'Sin título',
      contenido:  texto,
      resumen:    analisis.resumen
    });

    // Guardar análisis
    const items = [
      ...analisis.ideas_principales.map(i => ({ documento_id: doc.id, tipo: 'principal',  texto: i.texto, posicion: i.posicion || 0 })),
      ...analisis.ideas_secundarias.map(i => ({ documento_id: doc.id, tipo: 'secundaria', texto: i.texto, posicion: i.posicion || 0 })),
      ...analisis.conceptos_clave.map(i =>   ({ documento_id: doc.id, tipo: 'concepto',   texto: i.texto, posicion: i.posicion || 0 }))
    ];

    for (const item of items) {
      await sequelize.query(
        'INSERT INTO analisis (documento_id, tipo, texto, posicion) VALUES (:documento_id, :tipo, :texto, :posicion)',
        { replacements: item }
      );
    }

    res.json({ docId: doc.id, analisis });

  } catch (err) {
    console.error('Error detallado:', err.message);
    res.status(500).json({ message: 'Error al analizar el texto', detalle: err.message });
  }
});

// GET /api/llm/historial — documentos del usuario logueado
router.get('/historial', protect, async (req, res) => {
  try {
    const docs = await Document.findAll({
      where: { usuario_id: req.user.id },
      order: [['created_at', 'DESC']]
    });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/llm/todos — todos los documentos (para profesor)
router.get('/todos', protect, async (req, res) => {
  try {
    const docs = await Document.findAll({
      order: [['created_at', 'DESC']]
    });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;