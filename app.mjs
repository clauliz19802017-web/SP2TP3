//------------------------PASO 8:FINAL=> Configurar el servidor---------------------------//
//Este es el ARCHIVO PRINCIPAL porque inicializa (levanta) el servidor
//Conecta a la base de dartos
//Carga las rutas para gestionar todas las solicitudes
//permite una configuracion modular
import express from 'express';//Trae express para crear el servidor
import {connectDB} from './config/dbConfig.mjs';//Trae connectDB para conectar la base de datos
import superHeroRoutes from './routes/superHeroRoutes.mjs';//trae las rutas para saber que hacer cuando lleguen los pedidos

const app = express();//crea el servidor
const PORT = process.env.PORT || 3000;//define el puerto

//Middleware para parsear JSON- Permite que el servidor entienda JSON
app.use(express.json());

//Conexión a MongoDB (que es la base de datos)
connectDB();

//Configuracion de las rutas
app.use('/api', superHeroRoutes);

//Manejo de errores para rutas no encontradas
app.use((req, res)=> {
    res.status(404).send({ mensaje:"Ruta no encontrada"});
});

//Iniciar el servidor
app.listen(PORT, ()=>{
    console.log(`Servidor escuchando el puerto ${PORT}`);//Arranca el servidor en ese puerto
});
