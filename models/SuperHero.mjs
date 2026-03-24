//------------------------PASO 2: Definir el modelo de datos SuperHero---------------------------//
//Define el modelo de datos para superheroes utilizando Mongoose
//Establece la estructura y reglas de validación para los documentos que serán almacenados en MongoDB
//Asegura que cada documento de la colección siga una estructura consistente
//Garantiza que cada documento cumpla con requisitos del esquema (obligatoriedad de campos , tipos de datos,etc).

import mongoose from 'mongoose';//importa (trae)la librería

const superheroSchema = new mongoose.Schema({ //crea la plantilla con campos, tipos de datos y reglas
    nombreSuperHeroe: { type: String, required: true},
    nombreReal: { type: String, required: true},
    edad: { type: Number, min: 0},
    planetaOrigen: { type: String, default: 'Desconocido'},
    debilidad: String,
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    creador: String,
    createdAt: { type: Date, default: Date.now},
});

const superHero = mongoose.model ('SuperHero' , superheroSchema, 'Grupo-23');
//crea el modelo de mongoose llamdo SuperHero en base al esquema superheroSchema (servirá para buscar y actualizar documentos)
//los documentos se guardarán en la colección de MongoDB llamada Grupo-23 
export default superHero 
//Permite usar SuperHero en otros archivos mediante>> import superHero from './superHeroModel.js'

