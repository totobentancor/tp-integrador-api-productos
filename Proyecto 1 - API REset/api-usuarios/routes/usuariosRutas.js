const express = require("express");
const router = express.Router();

const {
    registrarUsuario,
    loginUsuario,
    listarUsuarios,
    obtenerUsuarioPorId,
    modificarUsuario,
    eliminarUsuario
} = require("../contoladores/usuariosControladores");

// Registrar un usuario
router.post("/", registrarUsuario);

router.post("/login", loginUsuario);

router.get("/", listarUsuarios);

router.get("/:id", obtenerUsuarioPorId);

router.put("/:id", modificarUsuario);

router.delete("/:id", eliminarUsuario);

module.exports = router;