const express = require("express");
const router = express.Router();

const {
    obtenerPedidos,
    crearPedido
} = require("../controllers/pedidosController");

router.get("/", obtenerPedidos);
router.post("/", crearPedido);

module.exports = router;