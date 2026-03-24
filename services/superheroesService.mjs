//------------------------PASO 4: Crear capa de servicio---------------------------//
//Este archivo implementa lo logica de negocio (para que esté en un solo lugar)
// Utiliza los métodos del repositorio para recuperar, buscar y filtrar datos de superheroes
//Se encarga de validar y transformar datos cuando es necesario
//Permite mantener el repositorio enfocado en el acceso a la base de datos (separando responsabilidades)
//-------Este archivo:
//>>> no busca datos directamente
//>>> solo llama al repositorio
//>>> organiza la lógica

import SuperHeroRepository from "../repositories/SuperHeroRepository.mjs";//Trae el repositorio, o sea, el “encargado de la base de datos”
//function=>bloque decodigo que trabaja solo //method=>bloque de codigo dentro de una clase u objeto
export async function obtenerSuperheroePorId(id){//“Traeme un superhéroe por su ID usando el repositorio”
    return await SuperHeroRepository.obtenerPorId(id);
}

export async function obtenerTodosLosSuperheroes(){//“Traeme todos los superhéroes”
    return await SuperHeroRepository.obtenerTodos();
}

export async function buscarSuperheroesPorAtributo(atributo,valor){//“Buscá superhéroes según algo específico”
    return await SuperHeroRepository.buscarPorAtributo(atributo,valor);
}

export async function obtenerSuperheroesMayoresDe30(){//“Traeme los superhéroes mayores de 30 años”
    return await SuperHeroRepository.obtenerMayoresDe30();
}