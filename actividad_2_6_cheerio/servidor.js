const express = require('express');
const ruta = require('./rutas/ruta');

const app = express();

app.use(express.json());

app.use('/', ruta);

//Declaramos el puerto que vamos a utilizar
const PUERTO = 3000;

//Decimos que escuche al puerto "3000".
app.listen(PUERTO, () => {
    console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
})