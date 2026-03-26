require('dotenv').config();
const express       = require('express');
const cors          = require('cors');
const { connectDB } = require('./config/db');
const { iniciarSensor } = require('./iot/sensor');

const app = express();
connectDB();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/llm',  require('./routes/llm'));
app.use('/api/iot',  require('./routes/iot'));

app.get('/', (req, res) => res.json({ mensaje: 'API Fibonacci funcionando ✓' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  iniciarSensor();
});