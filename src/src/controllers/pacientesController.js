const supabase = require('../config/supabase');

const obtenerPacientes = async (req, res) => {
  const { data, error } = await supabase
    .from('pacientes')
    .select('*');

  if (error) {
    return res.status(500).json(error);
  }

  res.json(data);
};

const crearPaciente = async (req, res) => {
  const {
    rut,
    nombre,
    apellido,
    edad,
    telefono,
    correo
  } = req.body;

  const { data, error } = await supabase
    .from('pacientes')
    .insert([
      {
        rut,
        nombre,
        apellido,
        edad,
        telefono,
        correo
      }
    ])
    .select();

  if (error) {
    return res.status(500).json(error);
  }

  res.status(201).json(data);
};
const obtenerPacientePorId = async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from('pacientes')
            .select('*')
            .eq('id_paciente', id)
            .single();

        if (error) {
            return res.status(404).json({
                mensaje: 'Paciente no encontrado',
                error: error.message
            });
        }

        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({
            mensaje: 'Error interno',
            error: error.message
        });
    }
};
module.exports = {
  obtenerPacientes,
  crearPaciente,
  obtenerPacientePorId
};