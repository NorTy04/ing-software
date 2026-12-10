
const supabase = require('../config/supabase');

// GET: Obtener todas las relaciones receta-diagnóstico
exports.obtenerRecetaDiagnosticos = async (req, res) => {
    const { data, error } = await supabase
        .from('receta_diagnostico')
        .select(`
            id_receta,
            id_diagnostico,
            recetas (id_receta, fecha),
            diagnosticos (id_diagnostico, nombre)
        `);

    if (error) return res.status(500).json({ error: error.message });

    res.json(data);
};

// GET: Obtener diagnósticos de una receta
exports.obtenerDiagnosticosPorReceta = async (req, res) => {
    const { id } = req.params;

    const { data, error } = await supabase
        .from('receta_diagnostico')
        .select(`
            id_receta,
            id_diagnostico,
            diagnosticos (id_diagnostico, nombre)
        `)
        .eq('id_receta', id);

    if (error) return res.status(500).json({ error: error.message });

    res.json(data);
};

exports.obtenerRecetaDiagnosticoPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from('receta_diagnostico')
            .select('*')
            .eq('id_receta', id)
            .single();

        if (error) {
            return res.status(404).json({
                mensaje: 'Receta Diagnostico no encontrado',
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

// POST: Asociar diagnóstico a receta
exports.crearRecetaDiagnostico = async (req, res) => {
    const { id_receta, id_diagnostico } = req.body;

    if (!id_receta || !id_diagnostico) {
        return res.status(400).json({
            error: 'Debe indicar la receta y el diagnóstico'
        });
    }

    const { data, error } = await supabase
        .from('receta_diagnostico')
        .insert([{
            id_receta,
            id_diagnostico
        }])
        .select()
        .single();

    if (error) return res.status(400).json({ error: error.message });

    res.status(201).json({
        mensaje: 'Diagnóstico asociado correctamente',
        relacion: data
    });
};
