const supabase = require('../config/supabase');

const obtenerPacientes = async (req, res) => {
  const { data, error } = await supabase
    .from('pacientes')
    .select('*')
    .eq('estado_activo', true);


  if (error) {
    return res.status(500).json(error);
  }

  res.json(data);
};

const obtenerPaciente = async (req, res) => {
  const { buscar } = req.query;

  const { data, error } = await supabase
    .from('pacientes')
    .select(`
      *,
      recetas(*)
    `)
    .or(`nombre.ilike.%${buscar}%,apellido.ilike.%${buscar}%`);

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

const actualizarPaciente = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('pacientes')
    .update(req.body)
    .eq('id_paciente', id)
    .select();

  if (error) {
    return res.status(500).json(error);
  }

  if (!data || data.length === 0) {
    return res.status(404).json({
      mensaje: 'Paciente no encontrado'
    });
  }

  res.json(data);
};

const eliminarPaciente = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('pacientes')
    .update({
      estado_activo: false
    })
    .eq('id_paciente', id)
    .select();

  if (error) {
    return res.status(500).json(error);
  }

  if (!data || data.length === 0) {
    return res.status(404).json({
      mensaje: 'Paciente no encontrado'
    });
  }

  res.json({
    mensaje: 'Paciente eliminado correctamente',
    paciente: data
  });
};

const buscarPacientePorRut = async (req, res) => {
  const { rut } = req.params;

  const { data, error } = await supabase
    .from('pacientes')
    .select('*')
    .eq('rut', rut)
    .single();

  if (error) {
    return res.status(404).json({
      error: 'Paciente no encontrado'
    });
  }

  res.json(data);
};

module.exports = {
  obtenerPacientes,
  crearPaciente,
  obtenerPacientePorId,
  actualizarPaciente,
  eliminarPaciente,
  buscarPacientePorRut,
  obtenerPaciente
};