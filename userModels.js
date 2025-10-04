// Importo mongoose para poder crear esquemas y modelos que definan
// la estructura de mis documentos en la base de datos MongoDB
const mongoose = require('mongoose'); 

// Defino el esquema (schema) que describe cómo se estructurarán 
// los documentos de usuarios que guardaré en mi colección de MongoDB
const userModel = new mongoose.Schema(
    {
        // Campo para almacenar el nombre de usuario
        nomuser: { 
            type: String,        // Indico que este campo será texto (cadena de caracteres)
            required: [true, 'El nombre de usuario es obligatorio'],  // No puedo crear un usuario sin este campo
            unique: true,        // Cada usuario debe tener un nombre único, no puedo repetirlos
            trim: true,          // Elimino espacios en blanco al inicio y al final automáticamente
            minlength: [3, 'El nombre de usuario debe tener al menos 3 caracteres'],  // Longitud mínima
            maxlength: [30, 'El nombre de usuario no puede superar 30 caracteres']    // Longitud máxima
        },
        
        // Campo para almacenar la contraseña del usuario
        password: {
            type: String,        // También es texto
            required: [true, 'La contraseña es obligatoria'],  // No puedo crear un usuario sin contraseña
            minlength: [4, 'La contraseña debe tener al menos 4 caracteres']  // Seguridad básica: mínimo 4 caracteres
            // NOTA IMPORTANTE: En un proyecto real, jamás guardaría la contraseña en texto plano
            // Debería usar bcrypt para encriptarla antes de guardarla en la base de datos
        }
    },
    {
        // Configuraciones adicionales del esquema
        
        // Con timestamps en true, mongoose me agrega automáticamente dos campos:
        // - createdAt: fecha y hora en que se creó el documento
        // - updatedAt: fecha y hora de la última actualización del documento
        timestamps: true,
        
        // Desactivo el campo __v que mongoose usa internamente para control de versiones
        // No lo necesito para este proyecto y hace más limpia la respuesta
        versionKey: false,
    }
)

// Creo el modelo "ModelUser" basado en el esquema que definí arriba
// Este modelo representa mi colección "usuarios" en la base de datos MongoDB
// A través de este modelo podré hacer operaciones como: create, find, update, delete
const ModelUser = mongoose.model("usuarios", userModel);

// Exporto el modelo para poder utilizarlo en otros archivos
// Lo importaré principalmente en routes/user.js para manejar el registro y login
module.exports = ModelUser;