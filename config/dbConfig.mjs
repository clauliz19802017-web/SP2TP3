//------------------------PASO 1: Configuracion de la conexión a MongoDB---------------------------//

//Archivo encargado de configuracion de base de datos y conexión a MOngoDB
//Centralizar la configuración de conexión en este archivo permite tener un único punto de configuración.
//Facilita el mantenimiento y asegura que los cambios en la configuración se realicen en un solo lugar
//Mejora la modularidad (división de algo grande en partes pequeñas) del código y poder reutilizarlo.

import mongoose from 'mongoose';//importa (trae)la librería

export async function connectDB() {
    try {//intenta conectarse a MongoDB mediante cadena de conexión
        await mongoose.connect('mongodb+srv://grupo-23:grupo-23@cursadanodejs.ls9ii.mongodb.net/Node-js');//(await)=>esperar conexión antes de seguir
        console.log('Conexión exitosa a MongoDB');//Si todo sale bien se muestra esto
    }
        catch (error) {// si algo falla captura el error
        console.error('Error al conectar a MongoDB:',error);//muestra el error
        process.exit(1); //instrucción de Node.js que termina el programa manualmente
        
        //Cuando un programa termina, siempre devuelve un número llamado código de salida (exit code).
        //process.exit() → termina el programa
        //process.exit(0) → terminó bien
        //process.exit(1) → terminó con error
        //Reglas:        //  0 => Todo salio bien        //  Nº Distinto de 0 => Error
        //En este ejemplo le estoy diciendo al sistema:"El programa terminó porque ocurrió un problema"

        
    }
    
}