// ==========================
// app.js - Servidor completo
// ==========================

// 1️⃣ Importo módulos necesarios
// Express me permite crear el servidor web de forma sencilla
const express = require("express");

// Importo la función que me conecta a MongoDB
const dbconnect = require("./config");

// Importo las rutas de usuario (registro y login)
const userRoutes = require("./routes/user");

// ==========================
// 2️⃣ Creo la aplicación Express
// ==========================
const app = express();

// ==========================
// 3️⃣ Configuro Express para leer JSON en el body
// Esto es necesario para poder recibir datos desde los formularios o Postman
// ==========================
app.use(express.json());

// ==========================
// 4️⃣ Configuro Express para servir archivos estáticos (frontend)
// Le indico que todos los archivos de la carpeta "public" estén disponibles
// Esto incluye login.html, styles.css y script.js
// ==========================
app.use(express.static('public'));

// ==========================
// 5️⃣ Rutas de la API
// Todas las rutas que empiecen con /api/users las manejo con userRoutes
// ==========================
app.use("/api/users", userRoutes);

// ==========================
// 6️⃣ Ruta raíz para abrir directamente la página de inicio
// Si ingreso a http://localhost:3005 cargará login.html
// ==========================
app.get("/", (req, res) => {
    // Envío el archivo login.html
    res.sendFile(__dirname + '/public/login.html');
});

// ==========================
// 7️⃣ Defino el puerto en el que el servidor escuchará
// ==========================
const PORT = 3005;

// ==========================
// 8️⃣ Pongo el servidor a escuchar peticiones
// Y muestro mensajes en consola para verificar
// ==========================
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📝 Endpoint de registro: http://localhost:${PORT}/api/users/register`);
    console.log(`🔐 Endpoint de login: http://localhost:${PORT}/api/users/login`);
});

// ==========================
// 9️⃣ Conecto a la base de datos MongoDB
// ==========================
dbconnect();
