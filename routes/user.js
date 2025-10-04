// Importo express para poder crear el enrutador que manejará mis rutas
const express = require('express');

// Creo un enrutador (router) que me permitirá organizar las rutas de autenticación
// de forma modular y separada del archivo principal
const router = express.Router();

// Importo el modelo de usuario que definí en userModels.js
// Este modelo me permite interactuar con la colección "usuarios" en MongoDB
// Subo un nivel con ../ porque este archivo está dentro de la carpeta routes
const ModelUser = require('../userModels'); 

// =============================================================================
// RUTA 1: REGISTRO DE USUARIO
// =============================================================================
// Esta ruta me permite crear nuevos usuarios en el sistema
// Se accede con: POST http://localhost:3005/api/users/register

router.post('/register', async (req, res) => {
    try {
        // Extraigo los datos que me envió el cliente desde el cuerpo de la petición
        // Espero recibir el nombre de usuario y la contraseña en formato JSON
        const { nomuser, password } = req.body; 
        
        // ===== VALIDACIÓN 1: Verifico que me hayan enviado ambos campos =====
        if (!nomuser || !password) {
            // Si falta alguno, respondo con código 400 (Bad Request)
            return res.status(400).send({ 
                error: "Datos incompletos", 
                mensaje: "Diligencia tanto el usuario como la contraseña para registrarte" 
            });
        }

        // ===== VALIDACIÓN 2: Verifico que el nombre de usuario no esté ya registrado =====
        // Busco en la base de datos si ya existe un usuario con ese nombre
        const usuarioExistente = await ModelUser.findOne({ nomuser });
        
        if (usuarioExistente) {
            // Si ya existe, respondo con código 409 (Conflict)
            return res.status(409).send({ 
                error: "Usuario ya existe", 
                mensaje: "El nombre de usuario ya está registrado. intentalo nuevamente" 
            });
        }

        // ===== CREACIÓN DEL USUARIO =====
        // Si pasó todas las validaciones, creo el nuevo usuario en la base de datos
        // El método create() inserta un nuevo documento en la colección "usuarios"
        const nuevoUsuario = await ModelUser.create({ nomuser, password }); 

        // ===== RESPUESTA EXITOSA =====
        // Envío respuesta con código 201 (Created) indicando que el recurso fue creado
        res.status(201).send({ 
            mensaje: "¡Usuario registrado exitosamente!",
            usuario: {
                id: nuevoUsuario._id,              // ID único generado por MongoDB
                nomuser: nuevoUsuario.nomuser,     // Nombre de usuario
                fechaCreacion: nuevoUsuario.createdAt  // Fecha de creación (timestamp automático)
            }
        }); 

    } catch (error) {
        // ===== MANEJO DE ERRORES =====
        // Si ocurre algún error inesperado, lo capturo aquí
        console.error("❌ Error en el proceso de registro:", error);
        
        // Respondo con código 500 (Internal Server Error)
        res.status(500).send({ 
            error: "Error del servidor", 
            mensaje: "Ocurrió un error al intentar registrar el usuario. Por favor intenta de nuevo",
            detalle: error.message 
        });
    }
});

// =============================================================================
// RUTA 2: INICIO DE SESIÓN (LOGIN)
// =============================================================================
// Esta ruta me permite autenticar usuarios que ya están registrados
// Se accede con: POST http://localhost:3005/api/users/login

router.post('/login', async (req, res) => {
    try {
        // Extraigo las credenciales que me envió el usuario
        const { nomuser, password } = req.body;

        // ===== VALIDACIÓN 1: Verifico que me hayan enviado ambos campos =====
        if (!nomuser || !password) {
            // Si falta alguno, respondo con error
            return res.status(400).send({ 
                error: "Datos incompletos", 
                mensaje: "Diligencia tanto el usuario como la contraseña para iniciar sesión" 
            });
        }

        // ===== PASO 1: Busco si existe un usuario con ese nombre =====
        // Uso findOne() para buscar en la base de datos
        const usuario = await ModelUser.findOne({ nomuser });

        // ===== VALIDACIÓN 2: Verifico si el usuario existe =====
        if (!usuario) {
            // Si no existe el usuario, respondo con código 401 (Unauthorized)
            // No especifico si el error es el usuario o la contraseña por seguridad
            return res.status(401).send({ 
                error: "Autenticación fallida", 
                mensaje: "El usuario o contraseña son incorrectos" 
            });
        }

        // ===== PASO 2: Verifico la contraseña =====
        // Comparo la contraseña que me enviaron con la que está guardada en la BD
        // IMPORTANTE: En un proyecto real NUNCA haría esta comparación directa
        // Debería usar bcrypt.compare() para comparar la contraseña encriptada
        if (usuario.password !== password) {
            // Si la contraseña no coincide, respondo con error 401
            return res.status(401).send({ 
                error: "Autenticación fallida", 
                mensaje: "El usuario o contraseña son incorrectos" 
            });
        }

        // ===== AUTENTICACIÓN EXITOSA =====
        // Si llegué hasta aquí, significa que el usuario existe y la contraseña es correcta
        // Respondo con código 200 (OK) y un mensaje de éxito
        res.status(200).send({ 
            mensaje: "¡Autenticación satisfactoria! Bienvenido al sistema",
            exito: true,
            usuario: {
                id: usuario._id,                    // ID del usuario en la BD
                nomuser: usuario.nomuser,           // Nombre de usuario
                ultimoAcceso: new Date()            // Fecha y hora actual del login
            }
        });

    } catch (error) {
        // ===== MANEJO DE ERRORES =====
        // Capturo cualquier error inesperado del servidor
        console.error("❌ Error en el proceso de login:", error);
        
        // Respondo con código 500
        res.status(500).send({ 
            error: "Error del servidor", 
            mensaje: "Ocurrió un error al intentar iniciar sesión. Por favor intenta de nuevo",
            detalle: error.message 
        });
    }
});

// =============================================================================
// EXPORTACIÓN DEL ENRUTADOR
// =============================================================================
// Exporto el router para poder usarlo en app.js
// Allí lo conectaré con app.use("/api/users", router)
module.exports = router;