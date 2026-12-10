
const supabase = require('../config/supabase');

// GET: Obtener todas las órdenes
exports.obtenerOrdenes = async (req, res) => {
    const { data, error } = await supabase
        .from('ordenes_trabajo')
        .select(`
            *,
            pacientes (id_paciente, rut, nombre, apellido),
            recetas (id_receta, fecha),
            usuarios (id_usuario, nombre)
        `)
        .order('id_orden', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });

    res.json(data);
};

// GET: Obtener orden por ID
exports.obtenerOrdenPorId = async (req, res) => {
    const { id } = req.params;

    const { data, error } = await supabase
        .from('ordenes_trabajo')
        .select(`
            *,
            pacientes (id_paciente, rut, nombre, apellido),
            recetas (id_receta, fecha),
            usuarios (id_usuario, nombre)
        `)
        .eq('id_orden', id)
        .single();

    if (error) return res.status(404).json({
        error: 'Orden de trabajo no encontrada'
    });

    res.json(data);
};

// POST: Crear orden de trabajo
exports.crearOrden = async (req, res) => {
    const {
        id_paciente,
        id_receta,
        id_vendedor,
        fecha_actual,
        fecha_estimada_entrega,
        convenio,
        descuento,
        total,
        abono,
        saldo,
        medio_pago,
        detalles_marco_cristal
    } = req.body;

    if (!id_paciente || !id_receta || !id_vendedor) {
        return res.status(400).json({
            error: 'Debe indicar paciente, receta y vendedor'
        });
    }

    const { data, error } = await supabase
        .from('ordenes_trabajo')
        .insert([{
            id_paciente,
            id_receta,
            id_vendedor,
            fecha_actual: fecha_actual || new Date().toISOString().split('T')[0],
            fecha_estimada_entrega,
            convenio,
            descuento: descuento ?? 0,
            total,
            abono: abono ?? 0,
            saldo,
            medio_pago,
            detalles_marco_cristal
        }])
        .select()
        .single();

    if (error) return res.status(400).json({ error: error.message });

    res.status(201).json({
        mensaje: 'Orden creada correctamente',
        orden: data
    });
};
