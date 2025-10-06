# Sistema de Autenticación - LoginAPI

- **Evidencia de desempeño:** GA7-220501096-AA5-EV01
- **Componente formativo:** Construcción de API
- **Caso:** Diseño y desarrollo de servicios web
- **Estudiante:** Elizabeth HernandezAroca
- **Ficha:** 2983215
- **Fecha:** Octubre 2025

## Descripción del Proyecto

Este proyecto es una **API REST** desarrollada en **Node.js** con **Express** para la gestión de autenticación de usuarios. Permite realizar operaciones de **registro** e **inicio de sesión** con validación de credenciales almacenadas en **MongoDB**.

El sistema incluye una interfaz web amigable que consume los servicios de la API, demostrando la integración completa entre el frontend y backend. El objetivo principal es mostrar la implementación de servicios web RESTful con buenas prácticas de desarrollo, código documentado y arquitectura en capas.

## 🎯 Funcionalidades Principales

✅ **Registro de usuarios** → Crear nuevas nombre usuario y contraseña  
✅ **Inicio de sesión** → Autenticación con validación de credenciales 
✅ **Validación de datos** → Verificación de campos obligatorios  
✅ **Mensajes de respuesta** → Feedback claro de autenticación satisfactoria o error  
✅ **Interfaz web incluida** → Frontend funcional para interactuar con la API

## Tecnologías Utilizadas

| Tecnología       Versión   | Descripción                                           |
|------------    |---------  |-------------------------------------------------------|
| **Node.js**    | v16.20.2  | Entorno de ejecución JavaScript del lado del servidor |
| **NPM**        | v8.19.4   | Gestor de paquetes de Node.js                         |
| **Express.js** | ^4.18.2   | Framework web minimalista y flexible para Node.js     |
| **MongoDB**    | v3.6.3    | Base de datos NoSQL orientada a documentos            |
| **Mongoose**   | ^5.13.20  | ODM (Object Data Modeling) para MongoDB               |
| **bcryptjs**   | ^3.0.2    | Librería para encriptación de contraseñas             |
| **Nodemon**    | ^3.1.0    | Herramienta de desarrollo para reinicio automático    |

## Requisitos Previos

Antes de ejecutar el proyecto, debe estar instalado:

- ✔️ **Node.js**  (versión 16.20.2 o superior)
- ✔️ **NPM**      (versión 8.19.4 o superior)
- ✔️ **MongoDB**  (versión 3.6.3 o superior)
- ✔️ **Git**      (para control de versiones)

---------------------------------------------------------------------

## Base de Datos - MongoDB

Nombre de la base de datos: loginBd
La base de datos contiene una colección principal para este proyecto demo:
Colección: usuarios
Almacena la información de los usuarios registrados en el sistema.
Estructura del documento:

```sql
{
  _id: ObjectId("..."),              // ID único generado por MongoDB
  nomuser: "Marina Aroca",            // Nombre del usuario
  password: "$2b$10$hash...",         // Contraseña encriptada con bcrypt
  createdAt: ISODate("2025-10-06"),  // Fecha de creación
  updatedAt: ISODate("2025-10-06")   // Fecha de última actualización
}
```
Ejemplo de documentos en la BD:

```sql
// Usuario 1
{
  _id: ObjectId("66e318c236b00833a0e8d7e2"),
  nomuser: "Marina Aroca",
  password: "$2h$10$wZjxFLx4iF6d.8F0814.deccEVr20/kxyPZE7Yxm0l0ctI7hOgy",
  createdAt: ISODate("2025-10-06T01:17:54.331+00:00"),
  updatedAt: ISODate("2025-10-06T01:17:54.331+00:00")
}

// Usuario 2
{
  _id: ObjectId("66e3195836b00833a0e8d7ea"),
  nomuser: "MariaGarcia",
  password: "$2b$10$0HG/Ml2/aPqqJ7J5wDBAleZUhxKuud4MsThQNuFZhu2mzE91bXwAC",
  createdAt: ISODate("2025-10-06T01:20:24.305+00:00"),
  updatedAt: ISODate("2025-10-06T01:20:24.305+00:00")
}
```
----------------------------------------------------------------------

## 💡 Características Destacadas

✅ Código completamente documentado → Todos los archivos contienen comentarios explicativos en español
✅ Arquitectura modular → Separación clara de responsabilidades (rutas, modelos, configuración)
✅ Validación de datos → Verificación de campos obligatorios y únicos
✅ Manejo de errores robusto → Respuestas HTTP apropiadas para cada escenario
✅ Seguridad básica → Encriptación de contraseñas con bcrypt
✅ API RESTful → Implementación de buenas prácticas REST
✅ Control de versiones → Proyecto gestionado con Git
✅ Frontend incluido → Interfaz web lista para usar

----------------------------------------------------------------------

## 🔒 Consideraciones de Seguridad
Implementado:

✅ Encriptación de contraseñas con bcrypt
✅ Validación de entradas
✅ Manejo de errores sin exponer información sensible
-----------------------------------------------------------------------


