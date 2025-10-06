// routes/user.js - Rutas de autenticación con seguridad (bcryptjs)

// Importo módulos necesarios
const express = require('express');
const router = express.Router();
// RUTA CORREGIDA: Asegúrate que el path es el correcto
const ModelUser = require('../userModels'); 
const bcrypt = require('bcryptjs'); // Importo bcryptjs para encriptación

// =============================================================================
// RUTA 1: REGISTRO DE USUARIO (POST /api/users/register)
// =============================================================================

router.post('/register', async (req, res) => {
    try {
        const { nomuser, password } = req.body; 
        
        // ===== VALIDACIONES =====
        if (!nomuser || !password) {
            return res.status(400).send({ 
                error: "Datos incompletos", 
                mensaje: "Diligencia tanto el usuario como la contraseña para registrarte" 
            });
        }
        
        const usuarioExistente = await ModelUser.findOne({ nomuser });
        if (usuarioExistente) {
            return res.status(409).send({ 
                error: "Usuario ya existe", 
                mensaje: "El nombre de usuario ya está registrado. intentalo nuevamente" 
            });
        }

        // ===== ENCRIPTACIÓN DE LA CONTRASEÑA =====
        const salt = await bcrypt.genSalt(10); 
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. CREACIÓN DEL USUARIO con la contraseña encriptada
        const nuevoUsuario = await ModelUser.create({ 
            nomuser, 
            password: hashedPassword // ¡Guardamos la versión encriptada!
        }); 

        // ===== RESPUESTA EXITOSA =====
        res.status(201).send({ 
            mensaje: "¡Usuario registrado exitosamente!",
            usuario: {
                id: nuevoUsuario._id,              
                nomuser: nuevoUsuario.nomuser,     
                fechaCreacion: nuevoUsuario.createdAt
            }
        }); 

    } catch (error) {
        console.error("❌ Error en el proceso de registro:", error);
        res.status(500).send({ 
            error: "Error del servidor", 
            mensaje: "Ocurrió un error al intentar registrar el usuario. Por favor intenta de nuevo",
            detalle: error.message 
        });
    }
});

// =============================================================================
// RUTA 2: INICIO DE SESIÓN (LOGIN) (POST /api/users/login)
// =============================================================================

router.post('/login', async (req, res) => {
    try {
        const { nomuser, password } = req.body;

        // ===== VALIDACIONES =====
        if (!nomuser || !password) {
            return res.status(400).send({ 
                error: "Datos incompletos", 
                mensaje: "Diligencia tanto el usuario como la contraseña para iniciar sesión" 
            });
        }

        // ===== PASO 1: Busco usuario =====
        const usuario = await ModelUser.findOne({ nomuser });

        if (!usuario) {
            return res.status(401).send({ 
                error: "Autenticación fallida", 
                mensaje: "El usuario o contraseña son incorrectos" 
            });
        }

        // ===== PASO CRÍTICO: VERIFICACIÓN DE LA CONTRASEÑA ENCRIPTADA =====
        const isMatch = await bcrypt.compare(password, usuario.password); 

        if (!isMatch) { 
            return res.status(401).send({ 
                error: "Autenticación fallida", 
                mensaje: "El usuario o contraseña son incorrectos" 
            });
        }

        // ===== AUTENTICACIÓN EXITOSA =====
        res.status(200).send({ 
            mensaje: "¡Autenticación satisfactoria! Bienvenido al sistema",
            exito: true,
            usuario: {
                id: usuario._id,                    
                nomuser: usuario.nomuser,           
                ultimoAcceso: new Date()            
            }
        });

    } catch (error) {
        console.error("❌ Error en el proceso de login:", error);
        res.status(500).send({ 
            error: "Error del servidor", 
            mensaje: "Ocurrió un error al intentar iniciar sesión. Por favor intenta de nuevo",
            detalle: error.message 
        });
    }
});

module.exports = router;
