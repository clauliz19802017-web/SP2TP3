//------------------------PASO 6: Configurar la capa de vistas---------------------------//
//Este archivo define las funciones de presentación de los datos
//organiza la información de los superheroes en un formato estructurado

export function renderizarSuperheroe(superheroe){//recibe un superheroe
    return {//crea un objeto mas prolijo y entendible.Por ejemplo cambia nombres para que sea mas legible
        Nombre: superheroe.nombreSuperHeroe,//nombreSuperHeroe (camelcase)se transformo en NOMBRE (mas legible)
        "Nombre Real": superheroe.nombreReal,//nombreReal (camelcase)se transformó en NOMBRE REAL (mas legible)
        Edad: superheroe.edad,
        "Planeta de Origen": superheroe.planetaOrigen,//se usan comillas cuando hay espacios entre palabras
        Debilidad: superheroe.debilidad,
        Poderes: superheroe.poderes,
        Aliados: superheroe.aliados,
        Enemigos:superheroe.enemigos

    };
}

   export function renderizarListaSuperheroes(superheroes)     {//recibe varios superheroes y a cada uno lo renderiza
        return superheroes.map(superheroe => renderizarSuperheroe(superheroe));//devuelve una lista de superheroes renderizados
}