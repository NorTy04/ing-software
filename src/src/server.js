
require('dotenv').config();

const express = require('express');
const cors = require('cors');



// Importar rutas
const usuariosRoutes = require('./routes/usuariosRoutes');
const pacientesRoutes = require('./routes/pacientesRoutes');
const diagnosticoRoutes = require('./routes/diagnosticoRoutes');
const recetasRoutes = require('./routes/recetasRoutes');
const recetaDiagnosticoRoutes = require('./routes/recetaDiagnosticoRoutes');
const ordenesTrabajoRoutes = require('./routes/ordenesTrabajoRoutes');


const app = express();

app.use(cors());
app.use(express.json());

// Registrar endpoints
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/diagnostico', diagnosticoRoutes);
app.use('/api/recetas', recetasRoutes);
app.use('/api/receta-diagnostico', recetaDiagnosticoRoutes);
app.use('/api/ordenes-trabajo', ordenesTrabajoRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API del sistema óptico funcionando correctamente'
    });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
