const express = require('express');
const router = express.Router();

//Llamamos al metodo de obtener datos desde el controlador.
const {
    obtenerDatos
} = require('../controladores/controlador');

//Cuando se ejecuta la ruta, nos muestra los datos que obtuvo nuestro metodo.
router.get('/trabajadores', obtenerDatos);

module.exports = router;