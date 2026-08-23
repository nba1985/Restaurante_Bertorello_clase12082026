const { sql } = require("../config/db");

const obtenerPedidos = async (req, res) => {
    try {
        const resultado = await sql.query`
            EXEC dbo.usp_ListarPedidos
        `;

        res.status(200).json(resultado.recordset);
    } catch (error) {
        console.error("Error al obtener pedidos:", error.message);

        res.status(500).json({
            mensaje: "Error al obtener los pedidos"
        });
    }
};

const crearPedido = async (req, res) => {
    try {
        const { mesa, idPlato, cantidad } = req.body;

        if (!mesa || !idPlato || !cantidad) {
            return res.status(400).json({
                mensaje: "Mesa, plato y cantidad son obligatorios"
            });
        }

        const request = new sql.Request();

        request.input("Mesa", sql.Int, Number(mesa));
        request.input("IdPlato", sql.Int, Number(idPlato));
        request.input("Cantidad", sql.Int, Number(cantidad));

        await request.execute("dbo.usp_CrearPedido");

        res.status(201).json({
            mensaje: "Pedido creado correctamente"
        });
    } catch (error) {
        console.error("Error al crear pedido:", error.message);

        if (error.number >= 50000) {
            return res.status(400).json({
                mensaje: error.message
            });
        }

        res.status(500).json({
            mensaje: "Error al crear el pedido"
        });
    }
};

const actualizarPedido = async (req, res) => {
    try {
        const idPedido = Number(req.params.id);
        const { cantidad, estado } = req.body;

        if (!idPedido) {
            return res.status(400).json({
                mensaje: "El id del pedido no es válido"
            });
        }

        if (!cantidad || !estado) {
            return res.status(400).json({
                mensaje: "Cantidad y estado son obligatorios"
            });
        }

        const request = new sql.Request();

        request.input("IdPedido", sql.Int, idPedido);
        request.input("Cantidad", sql.Int, Number(cantidad));
        request.input("Estado", sql.NVarChar(20), estado);

        await request.execute("dbo.usp_ActualizarPedido");

        res.status(200).json({
            mensaje: "Pedido actualizado correctamente"
        });
    } catch (error) {
        console.error("Error al actualizar pedido:", error.message);

        if (error.number === 50002) {
            return res.status(404).json({
                mensaje: error.message
            });
        }

        if (error.number >= 50000) {
            return res.status(400).json({
                mensaje: error.message
            });
        }

        res.status(500).json({
            mensaje: "Error al actualizar el pedido"
        });
    }
};

const eliminarPedido = async (req, res) => {
    try {
        const idPedido = Number(req.params.id);

        if (!idPedido) {
            return res.status(400).json({
                mensaje: "El id del pedido no es válido"
            });
        }

        const request = new sql.Request();

        request.input("IdPedido", sql.Int, idPedido);

        await request.execute("dbo.usp_EliminarPedido");

        res.status(200).json({
            mensaje: "Pedido cancelado correctamente"
        });
    } catch (error) {
        console.error("Error al eliminar pedido:", error.message);

        if (error.number === 50002) {
            return res.status(404).json({
                mensaje: error.message
            });
        }

        if (error.number >= 50000) {
            return res.status(400).json({
                mensaje: error.message
            });
        }

        res.status(500).json({
            mensaje: "Error al eliminar el pedido"
        });
    }
};


// =============================
// TOTAL POR MESA
// =============================

const obtenerTotalPorMesa = async (req, res) => {
    try {
        const mesa = Number(req.params.mesa);

        if (!mesa || mesa <= 0) {
            return res.status(400).json({
                mensaje: "La mesa debe ser mayor a cero"
            });
        }

        const request = new sql.Request();

        request.input("Mesa", sql.Int, mesa);

        const resultado = await request.execute(
            "dbo.usp_TotalPorMesa"
        );

        res.status(200).json(resultado.recordset[0]);

    } catch (error) {
        console.error(
            "Error al obtener total por mesa:",
            error.message
        );

        if (error.number >= 50000) {
            return res.status(400).json({
                mensaje: error.message
            });
        }

        res.status(500).json({
            mensaje: "Error al obtener el total de la mesa"
        });
    }
};


module.exports = {
    obtenerPedidos,
    crearPedido,
    actualizarPedido,
    eliminarPedido,
    obtenerTotalPorMesa
};