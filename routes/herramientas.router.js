// Este archivo contendra toda la logica para operar con los datos

const express = require('express');
const router = express.Router();

const db = require("../config/db");

// Utilizando express (framework JS) vamos a usar metodos de acceso
// localhost:3000/herramientas
// req = require = solicitud
// res = response = respuesta (JSON) 
router.get("/", async(req, res)=>{
    try {
        // preparamos el statement
        const query = 'SELECT * FROM herramientas LIMIT 10';
        
        // Deserializacion, el primer valor
        // El metodo query devuelve una Matriz
        const [rows] = await db.query(query);

        // Devolvemos los datos obtenidos como JSON
        res.json({
            success: true,
            data: rows
        })


    } catch (e) {
        console.error(`Error routerHerramientas:${e}`)
        // ¿Por que 500? Error generado del lado del servidor
        return res.status(500).json({
            success: false, 
            message: `Error en la comunicacion del servidor`,
            error: e
        })
    }
})

// Registrar
router.post("/", async(req, res)=>{
    try {
        
    } catch (e) {
        console.error(`Error routerHerramientas:${e}`)
        // ¿Por que 500? Error generado del lado del servidor
        return res.status(500).json({
            success: false, 
            message: `Error en la comunicacion del servidor`,
            error: e
        })
    }
})

// Editar
router.put("/", async(req, res)=>{
    try {
        
    } catch (e) {
        console.error(`Error routerHerramientas:${e}`)
        // ¿Por que 500? Error generado del lado del servidor
        return res.status(500).json({
            success: false, 
            message: `Error en la comunicacion del servidor`,
            error: e
        })
    }
})

// Eliminar
router.delete("/", async(req, res)=>{
    try {
        
    } catch (e) {
        console.error(`Error routerHerramientas:${e}`)
        // ¿Por que 500? Error generado del lado del servidor
        return res.status(500).json({
            success: false, 
            message: `Error en la comunicacion del servidor`,
            error: e
        })
    }
})

