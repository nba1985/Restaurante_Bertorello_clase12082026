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

module.exports = {
    obtenerPedidos,
    crearPedido
};