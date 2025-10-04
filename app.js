// Importo el módulo Express que me permite crear el servidor web de forma sencilla
const express = require("express");

// Importo la función que me conecta a la base de datos MongoDB
const dbconnect = require("./config");

// Importo las rutas de usuario que contienen el registro y login
const userRoutes = require("./routes/user");

// Creo la aplicación Express que será mi servidor
const app = express();

// Configuro Express para que pueda leer datos en formato JSON del body de las peticiones
// Esto es necesario para recibir el usuario y contraseña desde el cliente
app.use(express.json());

// Le indico a mi servidor que todas las rutas que empiecen con /api/users
// serán manejadas por el archivo user.js que está en la carpeta routes
app.use("/api/users", userRoutes);

// Creo una ruta raíz para verificar que el servidor está funcionando
app.get("/", (req, res) => {
    // Envío un mensaje de bienvenida al acceder a la raíz del servidor
    res.send({
        mensaje: "API de autenticación funcionando correctamente",
        endpoints: {
            registro: "POST /api/users/register",
            login: "POST /api/users/login"
        }
    });
});

// Defino el puerto en el que escuchará mi servidor
const PORT = 3005;

// Pongo mi servidor a escuchar peticiones en el puerto definido
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📝 Endpoint de registro: http://localhost:${PORT}/api/users/register`);
    console.log(`🔐 Endpoint de login: http://localhost:${PORT}/api/users/login`);
});

// Ejecuto la conexión a la base de datos MongoDB
dbconnect();