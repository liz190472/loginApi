// Importo mongoose que es la librería que me permite conectarme y trabajar con MongoDB
const mongoose = require('mongoose');

// Creo la función que establece la conexión con mi base de datos
const dbconnect = () => {
    // Configuro mongoose en modo estricto para que las validaciones sean más rigurosas
    // Esto me ayuda a prevenir errores al guardar datos en la base de datos
    mongoose.set('strictQuery', true);
    
    // Me conecto a MongoDB que está corriendo localmente en mi computadora
    // 127.0.0.1 es la dirección local (localhost)
    // 27017 es el puerto por defecto de MongoDB
    // loginBd es el nombre que le di a mi base de datos
    mongoose.connect("mongodb://127.0.0.1:27017/loginBd", {
        // ✨ Añadimos estas dos opciones para evitar las advertencias de deprecación (DeprecationWarning)
        // 1. Usa el nuevo parser de URLs
        useNewUrlParser: true,
        // 2. Usa el nuevo motor de Server Discovery and Monitoring
        useUnifiedTopology: true,
    })
        .then(() => {
            // Si la conexión es exitosa, muestro este mensaje en la consola
            console.log("✅ Conexión exitosa a MongoDB");
            console.log("📦 Base de datos: loginBd");
        })
        .catch((err) => {
            // Si hay algún error al intentar conectarme, capturo el error y lo muestro
            console.error("❌ Error al conectar con MongoDB:", err.message);
            // Muestro un mensaje adicional para ayudar a solucionar el problema
            console.error("💡 Verifica que MongoDB esté corriendo: ejecuta 'mongod' en otra terminal");
        });
}

// Exporto la función para poder usarla en otros archivos de mi proyecto
// Específicamente la importaré en app.js para conectar al iniciar el servidor
module.exports = dbconnect;
