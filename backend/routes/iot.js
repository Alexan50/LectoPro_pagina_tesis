const express              = require('express');
const { getUltimaLectura } = require('../iot/sensor');
const { sequelize }        = require('../config/db');
const router               = express.Router();

// GET /api/iot/estado — última lectura en tiempo real
router.get('/estado', (req, res) => {
  try {
    const lectura = getUltimaLectura();
    res.json(lectura);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/iot/historial — últimas 50 lecturas
router.get('/historial', async (req, res) => {
  try {
    const [lecturas] = await sequelize.query(
      `SELECT * FROM iot_lecturas ORDER BY created_at DESC LIMIT 50`
    );
    res.json(lecturas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/iot/estadisticas — resumen del día
router.get('/estadisticas', async (req, res) => {
  try {
    const [stats] = await sequelize.query(`
      SELECT
        COUNT(*)                                            AS total_lecturas,
        AVG(calidad)::INTEGER                               AS calidad_promedio,
        COUNT(CASE WHEN estado = 'MALO' THEN 1 END)        AS lecturas_malas,
        COUNT(CASE WHEN estado = 'BUENO' THEN 1 END)       AS lecturas_buenas,
        COUNT(CASE WHEN ventilacion = 'ACTIVA' THEN 1 END) AS veces_ventilacion
      FROM iot_lecturas
      WHERE created_at >= NOW() - INTERVAL '24 hours'
    `);
    res.json(stats[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;