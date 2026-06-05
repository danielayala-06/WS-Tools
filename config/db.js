const mysql = require('mysql2/promise')
require("dotenv").config()

// Pool de conexiones => número definido de conexiones disponibles
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone:"-05:00"
});

// Inicializar la conexion a travez de una funcion anonima
(async ()=>{
    try {
        // await... getConection() puede tomar un tiempo indeterminado en ejecutarse
        const conexion = await pool.getConnection();
        console.log(`Conexiona al server MySQL ${conexion}`)
        conexion.release()
    } catch (error) {
        console.error(`Error en la conexion con MySQL ${error}`)
    }
})()

module.exports = pool;