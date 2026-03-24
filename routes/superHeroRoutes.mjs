//------------------------PASO 7: Configurar las rutas---------------------------//
//Este archivo define los endpoints (rutas)necesarias para cada operación del controlador
//las solicitudes HTTP se manejan de forma estructurada y predecible
//--Define las URLs (endpoints) por donde la gente puede pedir datos
//--Es como un mapa de caminos:cada URL → lleva a una función del controlador
import express from 'express';
import {//Trae las funciones que van a responder cuando alguien entre a una ruta
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller
} from '../controllers/superheroesController.mjs';

const router = express.Router();//crea un organizador de rutas

router.get('/heroes', obtenerTodosLosSuperheroesController);//Cuando alguien entra a heroes ejecuta obtenerTodosLosSuperheroesController
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);

export default router;//router disponible para compartir con otros archivos