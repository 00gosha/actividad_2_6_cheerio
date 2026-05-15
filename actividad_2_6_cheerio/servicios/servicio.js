const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const extraerDatos = async () => {


    try {
        //Aqui tuve un problema que lo arregle investigando, y era que estaba teniendo
        //problemas con mi ruta.
        const rutaHTML = path.join(__dirname, '../presentacion/index.html');


        const html = fs.readFileSync(rutaHTML, 'utf-8');

        //Validacion si esque el HTML esta vacio
        if (!html === "") {
            throw new Error("El archivo HTMl esta vacio");
        }

        //Cargamos Cheerio
        const $ = cheerio.load(html);

        //Creamos Lista a la que vamos a agregar los trabajadores que vayamos guardando desde el HTML
        //La forma de recorrer el HTML no la conocia ya que no estoy muy familiarizado con Cheerio, pero segun investigue
        // es similar a un for each va recorriendo y a medida que avanza va extrayendo los textos.
        const trabajadores = [];

        $('.trabajador').each((i, el) => {

            const nombre = $(el).find('.nombre').text();
            const apellido = $(el).find('.apellido').text();
            const fecha_nacimiento = $(el).find('.fecha_nacimiento').text();
            const cargo = $(el).find('.cargo').text();

            //Agregamos los trabajadores extraidos a la lista.
            trabajadores.push({ nombre, apellido, fecha_nacimiento, cargo});
        });
        //Devolvemos la lista de trabajadores.
        return trabajadores;

    } catch (error) {

        throw new Error("Error leyendo el archivo HTML");
    }
};

module.exports = { extraerDatos };
