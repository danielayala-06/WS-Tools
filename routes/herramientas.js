// Este archivo contendra toda la logica para operar con los datos

const express = require('express');
const router = express.Router();

const db = require("../config/db");
const { route } = require('../server');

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

// Buscador
router.get("/:id", async(req, res)=>{
    try {

        // preparamos el statement
        const query = 'SELECT * FROM herramientas WHERE idherramienta = ?';
        
        // Deserializacion, el primer valor
        // El metodo query devuelve una Matriz
        const [rows] = await db.query(query, [req.params.id]);

        if(rows.length === 0){
            return res.status(404).json({
               success: false,
               message: 'not found',
            })
        }

        // Devolvemos los datos obtenidos como JSON
        res.json({
            success: true,
            data: rows[0]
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
        
        // Consulta
        const query = 'INSERT INTO herramientas (nombre, marca, descripcion, condicion, tipo) VALUES(?,?,?,?,?)'

        // Obtener los datos
        const {nombre, marca, descripcion, condicion, tipo} = req.body;

        // El WS tiene que tener la capcidad de validar
        if(!nombre || nombre === ""){
            return res.status(400).json({
                success: false, 
                message: 'nombre not found'
            });
        }
        if(!marca || marca === ""){
            return res.status(400).json({
                success: false, 
                message: 'marca not found'
            });
        }
        if(!descripcion || descripcion === ""){
            return res.status(400).json({
                success: false, 
                message: 'descripcion not found'
            });
        }

        // Datos requridos para los comodines
        const values = [
            nombre,
            marca,
            descripcion,
            condicion,
            tipo
        ]
        
        // Ejecutamos la consulta
        const result = await db.query(query, values);
        // Informar la ejecucion de la operacion
        res.status(201).json({
            success: true,
            message: 'Herramienta registrada correctamente',
            id: result.insertId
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

// Editar
router.put("/:id", async(req, res)=>{
    try {
        const query = `UPDATE herramientas SET 
                        nombre = ?,
                        marca = ?,
                        descripcion = ?,
                        condicion = ?,
                        tipo = ?
                    WHERE idherramienta = ?`

        // ¿Existe el ID que solicitan actualizar?
        const [resultHerramientas] = await db.query("SELECT  * FROM herramientas WHERE idherramienta = ?", [req.params.id])
        
        if(resultHerramientas.length == 0){
            return res.status(404).json({
                success: false,
                message: `herramienta not found ${req.params.id}`,
            });
        }

        // Obtener los datos
        const {nombre, marca, descripcion, condicion, tipo} = req.body;
        
        // El WS tiene que tener la capcidad de validar
        if(!nombre || nombre === ""){
            return res.status(400).json({
                success: false, 
                message: 'nombre not found'
            });
        }
        if(!marca || marca === ""){
            return res.status(400).json({
                success: false, 
                message: 'marca not found'
            });
        }
        if(!descripcion || descripcion === ""){
            return res.status(400).json({
                success: false, 
                message: 'descripcion not found'
            });
        }
        if(!condicion || condicion === ""){
            return res.status(400).json({
                success: false, 
                message: 'condicion not found'
            });
        }
        if(!tipo || tipo === ""){
            return res.status(400).json({
                success: false, 
                message: 'tipo not found'
            });
        }

        // Datos requridos para los comodines
        const values = [
            nombre,
            marca,
            descripcion,
            condicion,
            tipo,
            req.params.id
        ]
        const [result] = await db.query(query, values);

        res.json({
            success: true,
            message: 'Actualizado correctamente'
        });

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

module.exports = router