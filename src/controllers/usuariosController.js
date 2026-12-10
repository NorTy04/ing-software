
const supabase = require('../config/supabase');
const bcrypt = require('bcryptjs');


exports.obtenerUsuarios = async (req, res) => {
    const { nombre } = req.params;
    const { data, error } = await supabase
        .from('usuarios')
        .select('id_usuario, rut, nombre, correo, rol');
    if (error) return res.status(500).json({ error: error.message });

    res.json(data);
};


exports.obtenerUsuarioPorId = async (req, res) => {
    const { id } = req.params;

    const { data, error } = await supabase
        .from('usuarios')
        .select('id_usuario, rut, nombre, correo, rol')
        .eq('id_usuario', id)
        .single();

    if (error) return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json(data);
};


exports.crearUsuario = async (req, res) => {
    try {
        const { rut, nombre, correo, contrasena, rol } = req.body;

        if (!rut || !nombre || !correo || !contrasena || !rol) {
            return res.status(400).json({
                error: 'Todos los campos son obligatorios'
            });
        }

        const contrasenaHash = await bcrypt.hash(contrasena, 10);

        const { data, error } = await supabase
            .from('usuarios')
            .insert([{
                rut,
                nombre,
                correo,
                contrasena: contrasenaHash,
                rol
            }])
            .select('id_usuario, rut, nombre, correo, rol')
            .single();

        if (error) return res.status(400).json({ error: error.message });

        res.status(201).json({
            mensaje: 'Usuario creado correctamente',
            usuario: data
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
  const { nombre, contrasena } = req.body;

  if (!nombre || !contrasena) {
    return res.status(400).json({ error: 'Nombre de usuario y contraseña son obligatorios' });
  }


  const { data: user, error } = await supabase
    .from('usuarios')
    .select('id_usuario, nombre, contrasena, rol')
    .eq('nombre', nombre)
    .maybeSingle();

  if (error) return res.status(500).json({ error: 'Error al consultar la base de datos' });


  if (!user || !(await bcrypt.compare(contrasena, user.contrasena))) {
    return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  }

  return res.status(200).json({
    mensaje: 'Inicio de sesión exitoso',
    usuario: { id: user.id_usuario, nombre: user.nombre, rol: user.rol }
  });
};