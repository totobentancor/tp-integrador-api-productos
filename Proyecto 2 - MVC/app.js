// Importaciones y carga de variables de entorno
require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var logger = require('morgan');
const { requiereLogin, requiereAdmin } = require('./middlewares/auth');

//Importación de rutas y sesiones
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const productosRouter = require('./routes/rutas');

const session = require('express-session');
const authRouter = require('./routes/auth');

var app = express();

// view engine setup (Configuración del motor de vistas, avisa a Express que vamos a usar EJS y dónde están las vistas)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 } // la sesión dura 1 hora
}));

// dejo el usuario logueado disponible en todas las vistas (para por ejemplo saber si mostrar o no el botón de usuarios)
app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  next();
});

const conexionMongoDB = require("./libs/db_mongo");
conexionMongoDB();

app.use('/', authRouter);                      // Público (login y logout)
app.use(requiereLogin);                        // Barrera: exige estar logueado
app.use('/', indexRouter);                     // Inicio / Dashboard
app.use('/users', requiereAdmin, usersRouter); // solo administrador
app.use('/productos_fotos', productosRouter);  // Gestión de productos

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;