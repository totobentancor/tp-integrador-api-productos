require("dotenv").config();

const express = require("express");
const conectarDB = require("./config/database");
const usuariosRoutes = require("./routes/usuariosRutas");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Rutas de usuarios
app.use("/api/usuarios", usuariosRoutes);

// Conexión a MongoDB
conectarDB();

app.listen(PORT, () => {
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});