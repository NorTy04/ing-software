const express = require('express');
const cors = require('cors');

const pacientesRoutes = require('./routes/pacientesRoutes');



const app = express();

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API funcionando correctamente'
  });
});

app.use(cors());
app.use(express.json());

app.use('/api/pacientes', pacientesRoutes);

module.exports = app;