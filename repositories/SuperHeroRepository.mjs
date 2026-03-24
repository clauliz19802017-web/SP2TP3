//------------------------PASO 3-b: Archivo de implementación---------------------------//
//Este archivo implementa los métodos utilizando Mongoose para interactuar con MongoDB y realizar operaciones.
//Centralizar las operaciones en el repositorio mejora la organización y permite un acceso controlado y uniforme  a los datos.
import SuperHero from '../models/SuperHero.mjs';//llama al modelo de mongoose llamdo SuperHero creado en base al esquema superheroSchema 
import IRepository from './IRepository.mjs';//llama a la clase identificada como IRepository que define métodos
class SuperHeroRepository extends IRepository { //nueva clase=>SuperHeroRepository
                                                //extends IRepository → indica que hereda de la clase IRepository.Esto significa que todos los métodos de IRepository están presentes
    
    async obtenerPorId(id) { //Método => obtenerPorId
        return await SuperHero.findById(id);
    }

    async obtenerTodos() {
        return await SuperHero.find({});
    }

     async buscarPorAtributo(atributo,valor) {//Método => buscarPorAtributo
        //RESOLVER=>completar la logica para que funcione con Mongoose y la coleccion SuperHero
         const query = {};//Creamos un objeto vacío que será el filtro para MongoDB.
        query[atributo] = valor;//asignamos campo y valor que queremos filtrar
        return await SuperHero.find(query);
        //SuperHero.find(query) → busca todos los documentos que cumplan la condición en MongoDB.
        //await → espera que la base de datos devuelva los resultados.
        //return → devuelve los resultados
    }

    async obtenerMayoresDe30() {//Método => obtenerMayoresde30
        //RESOLVER
         return await SuperHero.find({ edad: { $gt: 30 } });
        // $gt → operador de MongoDB "greater than" (mayor que)-busca todos los documentos donde el campo edad sea mayor que 30.
        //await → espera que la base de datos devuelva los resultados.
        //return → devuelve los resultados
    }
}

export default new SuperHeroRepository ();
//new SuperHeroRepository() → aquí creo un objeto con todos los métodos listos para usar.Sin new, solo tendría la definición de la clase, pero no podrías llamar a los métodos porque no hay objeto.
