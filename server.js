require('dotenv').config()

// Es necesario desplegar/ejecutar la aplicacion
const express= require("express") 
const cors = require("cors") // Intercambio de recursos entre dominios

const app = express();
const port = process.env.PORT || 3000;

// Canales de comunicacion / Middleware
app.use(cors());
app.use(express.json());

// Rutas 
app.use('/api/herramientas', require('./routes/herramientas'));

// Iniciamos nuestro servidor
app.listen(port, ()=>{
    console.log(`Server iniciado en http://localhost:${port}`)
})

module.exports = app;