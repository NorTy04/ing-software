
const supabase = require('../config/supabase');

// GET: Obtener todas las recetas
exports.obtenerRecetas = async (req, res) => {
    const { data, error } = await supabase
        .from('recetas')
        .select(`
            *,
            pacientes (id_paciente, rut, nombre, apellido),
            usuarios (id_usuario, nombre, rut)
        `)
        .order('id_receta', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });

    res.json(data);
};

// GET: Obtener receta por ID
exports.obtenerRecetaPorId = async (req, res) => {
    const { id } = req.params;

    const { data, error } = await supabase
        .from('recetas')
        .select(`
            *,
            pacientes (id_paciente, rut, nombre, apellido),
            usuarios (id_usuario, nombre, rut)
        `)
        .eq('id_receta', id)
        .single();

    if (error) return res.status(404).json({
        error: 'Receta no encontrada'
    });

    res.json(data);
};

// POST: Crear receta
exports.crearReceta = async (req, res) => {
    const {
        id_paciente,
        id_profesional,
        fecha,
        vigente,
        vision_sin_correccion,
        tipo_lente,
        ojo_der_esfera,
        ojo_der_cilindro,
        ojo_der_eje,
        ojo_izq_esfera,
        ojo_izq_cilindro,
        ojo_izq_eje,
        agudeza_visual,
        distancia_pupilar,
        adicion,
        observaciones
    } = req.body;

    if (!id_paciente || !id_profesional) {
        return res.status(400).json({
            error: 'Debe indicar el paciente y el profesional'
        });
    }

    const { data, error } = await supabase
        .from('recetas')
        .insert([{
            id_paciente,
            id_profesional,
            fecha: fecha || new Date().toISOString().split('T')[0],
            vigente: vigente ?? true,
            vision_sin_correccion,
            tipo_lente,
            ojo_der_esfera,
            ojo_der_cilindro,
            ojo_der_eje,
            ojo_izq_esfera,
            ojo_izq_cilindro,
            ojo_izq_eje,
            agudeza_visual,
            distancia_pupilar,
            adicion,
            observaciones
        }])
        .select()
        .single();

    if (error) return res.status(400).json({ error: error.message });

    res.status(201).json({
        mensaje: 'Receta creada correctamente',
        receta: data
    });
};
