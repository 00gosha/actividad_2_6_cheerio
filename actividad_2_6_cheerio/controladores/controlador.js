//Utilizamos el metodo extraer datos de nuestro servicio.
const { extraerDatos } = require ('../servicios/servicio');

const obtenerDatos = async (req, res) => {
    try {

        const datos = await extraerDatos();

        //Validacion si esque no hay trabajadores.
        if (datos.length === 0) {
            return res.status(404).json(
            {
                mensaje: 'No se encontraron trabajadores.'
            }
            );
        }

        res.status(200).json(
        {
            trabajadores: datos
        }
        );

    } catch (error) {
        //En caso de que ocurra cualquier otro error lo tomara este catch.
        res.status(500).json(
        {
            mensaje: error.message
        }
        );
    }
};

module.exports = {
    obtenerDatos
};
