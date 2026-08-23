const { sql } = require("../config/db");

const obtenerPlatos = async (req, res) => {
    try {
        const resultado = await sql.query`
            EXEC dbo.usp_ListarPlatos
        `;

        res.status(200).json(resultado.recordset);
    } catch (error) {
        console.error("Error al obtener platos:", error.message);

        res.status(500).json({
            mensaje: "Error al obtener los platos"
        });
    }
};

module.exports = {
    obtenerPlatos
};