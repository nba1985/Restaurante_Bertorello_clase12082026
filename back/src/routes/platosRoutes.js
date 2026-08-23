const express = require("express");
const router = express.Router();

const {
    obtenerPlatos
} = require("../controllers/platosController");

router.get("/", obtenerPlatos);

module.exports = router;