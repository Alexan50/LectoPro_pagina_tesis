const { SerialPort }    = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const { sequelize }     = require('../config/db');

// Cambia 'COM3' por el puerto que use SimulIDE en tu PC
const PORT_SERIAL = 'COM3';
const BAUD_RATE   = 9600;

let ultimaLectura = {
  sensor:      0,
  calidad:     0,
  estado:      'BUENO',
  ventilacion: 'APAGADA',
  timestamp:   new Date()
};

const iniciarSensor = () => {
  try {
    const port   = new SerialPort({ path: PORT_SERIAL, baudRate: BAUD_RATE });
    const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

    port.on('open', () => {
      console.log(`✅ IoT conectado en ${PORT_SERIAL}`);
    });

    parser.on('data', async (data) => {
      try {
        const trimmed = data.trim();
        if (!trimmed.startsWith('{')) return;

        const json = JSON.parse(trimmed);
        ultimaLectura = { ...json, timestamp: new Date() };

        console.log(`📡 IoT: Calidad=${json.calidad}% | Estado=${json.estado} | Ventilación=${json.ventilacion}`);

        // Guardar en PostgreSQL
        await sequelize.query(
          `INSERT INTO iot_lecturas (sensor, calidad, estado, ventilacion)
           VALUES (:sensor, :calidad, :estado, :ventilacion)`,
          {
            replacements: {
              sensor:      json.sensor,
              calidad:     json.calidad,
              estado:      json.estado,
              ventilacion: json.ventilacion
            }
          }
        );
      } catch (err) {
        // Ignorar líneas que no son JSON
      }
    });

    port.on('error', (err) => {
      console.error('❌ Error IoT:', err.message);
    });

  } catch (err) {
    console.error('❌ No se pudo conectar al sensor:', err.message);
  }
};

const getUltimaLectura = () => ultimaLectura;

module.exports = { iniciarSensor, getUltimaLectura };