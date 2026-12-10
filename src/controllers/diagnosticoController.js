
const supabase = require('../config/supabase');

// GET: Obtener todos los diagnósticos
exports.obtenerDiagnosticos = async (req, res) => {
    const { data, error } = await supabase
        .from('diagnosticos')
        .select('*')
        .order('id_diagnostico');

    if (error) return res.status(500).json({ error: error.message });

    res.json(data);
};

// GET: Obtener diagnóstico por ID
exports.obtenerDiagnosticoPorId = async (req, res) => {
    const { id } = req.params;

    const { data, error } = await supabase
        .from('diagnosticos')
        .select('*')
        .eq('id_diagnostico', id)
        .single();

    if (error) return res.status(404).json({
        error: 'Diagnóstico no encontrado'
    });

    res.json(data);
};

// POST: Crear diagnóstico
exports.crearDiagnostico = async (req, res) => {
    const { nombre } = req.body;

    if (!nombre) {
        return res.status(400).json({
            error: 'El nombre del diagnóstico es obligatorio'
        });
    }

    const { data, error } = await supabase
        .from('diagnosticos')
        .insert([{ nombre }])
        .select()
        .single();

    if (error) return res.status(400).json({ error: error.message });

    res.status(201).json({
        mensaje: 'Diagnóstico creado correctamente',
        diagnostico: data
    });
};
