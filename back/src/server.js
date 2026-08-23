const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { conectarDB } = require("./config/db");

const pedidosRoutes = require("./routes/pedidosRoutes");
const platosRoutes = require("./routes/platosRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API Restaurante Bertorello funcionando correctamente");
});

app.use("/api/pedidos", pedidosRoutes);
app.use("/api/platos", platosRoutes);

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    await conectarDB();

    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
};

iniciarServidor();