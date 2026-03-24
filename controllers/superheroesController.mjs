//------------------------PASO 5: Crear el Controlador---------------------------//
//Este archivo implementa el controlador para gestionar las solicitudes HTTP (maneja lo que llega desde afuera), llamando a los servicios correspondientes y utilizando las vistas para presentar datos (asi los presenta ordenados).Como un recepcionista que recibe pedidos, los transfiere y presenta una respuesta.
//usa funciones especificas para cada endpoint (ruta),por eso actua como intermediario (entre usuario y logica o servicio)
// facilitala separacion de responsabilidades y la organizacion del codigo


import {obtenerSuperheroePorId, obtenerTodosLosSuperheroes, buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30}
from '../services/superheroesService.mjs';//Trae funciones que ya existen en el servicio
import {renderizarSuperheroe, renderizarListaSuperheroes}
from '../views/responseView.mjs';//Trae funciones que le ayudan a mostrar la respuesta

//1=> Es una funcion del controlador-Se ejecuta cuando alguien pide un superheroe
//a-Recibe un ID
//b-Llama al servicio
//c-Si no existe → 404
//d-Si existe → lo formatea
//e-Devuelve respuesta
//-Si falla algo → 500
//Renderizar = preparar y mostrar datos de forma entendible
//Exportar = hacer que una función se pueda usar (compartir) con otros archivos
export async function obtenerSuperheroePorIdController(req, res) {//Funcion del controlador//req=>peticion , res=> respuesta
    try{
        const {id} = req.params;
        const superheroe = await obtenerSuperheroePorId(id);//Le pide al service que busque un superheroe
        if(!superheroe) {//Si no existe el superheroe...
            return res.status(404).send({ mensaje: 'Superheroe no encontrado'});
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);//Pasa los datos x la vista => + prolijos
        //superheroe → viene de la base de datos (datos “crudos”)
        //renderizarSuperheroe → los acomoda
        //superheroeFormateado → queda listo para mostrar
         res.status(200).json(superheroeFormateado);//si todo salió bien devuelve los datos en JSON
    }
    catch(error){//si algo salio mal...
        res.status(500).send({mensaje:'Error al obtener el superheroe', error : error.message});
    }
}

//2
export async function obtenerTodosLosSuperheroesController(req, res) {
    try{
        const superheroes = await obtenerTodosLosSuperheroes();
        
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    }
    catch(error){
        res.status(500).send({mensaje:'Error al obtener los superheroes', error : error.message});
    }
}

//3
export async function buscarSuperheroesPorAtributoController(req, res) {
    try{
        const {atributo, valor} = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if(superheroes.length === 0) {//si la lista esta vacia...
            return res.status(404).send({ mensaje: 'No se encontraron superheroes con ese atributo'});
        }

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    }
    catch(error){
        res.status(500).send({mensaje:'Error al buscar los superheroes', error : error.message});
    }
}

//4
export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try{
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if(superheroes.length === 0) {
            return res.status(404).send({ mensaje: 'No se encontraron superheroes mayores de 30 años'});
        }

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    }
    catch(error){
        res.status(500).send({mensaje:'Error al obtener superheroes mayores de 30', error : error.message});
    }
}