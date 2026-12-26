# Sistema de Control de Rescate y Adopción Animal

## Actividad 8 - Desarrollo del Backend y API REST

### 1. Descripción del proyecto

Este proyecto corresponde al desarrollo del Backend del Sistema de Control de Rescate y Adopción Animal, mediante una API REST que permite registrar, consultar, actualizar y eliminar casos de rescate almacenados en MongoDB.

### 2. Tecnologías utilizadas

- Node.js: entorno de ejecución de JavaScript.
- Express: desarrollo del servidor y las rutas HTTP.
- MongoDB: base de datos documental.
- Mongoose: conexión, modelado y validación de datos.
- MongoDB Compass: administración de la base de datos.
- cURL: pruebas de los endpoints.
- Visual Studio Code: edición del código fuente.
- Git y GitHub: control de versiones.

### 3. Estructura del proyecto

- index.js: configuración del servidor, esquema, modelo y endpoints.
- package.json: configuración y dependencias del proyecto.
- package-lock.json: registro de versiones de las dependencias.
- .gitignore: exclusión de archivos y carpetas innecesarios.
- README.md: documentación del proyecto.

### 4. Instalación y ejecución

Requisitos previos:

- Tener instalado Node.js y npm.
- Tener instalado y activo MongoDB.

Instalar las dependencias:

    npm install

Iniciar el servidor:

    node index.js

Dirección del servidor:

    http://localhost:3000

### 5. Base de datos

- Base de datos: rescate_animal
- Colección: Rescates
- Puerto de MongoDB: 27017

### 6. Endpoints de la API REST

| Método | Ruta | Función |
|---|---|---|
| GET | /api/rescates | Consultar todos los rescates |
| GET | /api/rescates/:id | Consultar un rescate por ID |
| POST | /api/rescates | Registrar un nuevo rescate |
| PUT | /api/rescates/:id | Actualizar un rescate |
| DELETE | /api/rescates/:id | Eliminar un rescate |

Se utiliza el prefijo /api para identificar las rutas destinadas al intercambio de datos.

### 7. Validación de datos

Todos los campos definidos en el esquema son obligatorios.

- ID: generado automáticamente.
- Título: cadena de texto.
- Descripción: cadena de texto.
- Categoría: Perro, Gato o Silvestre.
- Urgencia: Alta, Media o Baja.
- Estado: Rescatado, En Tratamiento, En Adopción o Adoptado.

### 8. Códigos de respuesta HTTP

- 200 OK: operación exitosa.
- 201 Created: documento creado correctamente.
- 400 Bad Request: datos o identificador no válidos.
- 404 Not Found: rescate no encontrado.
- 500 Internal Server Error: error interno del servidor.

### 9. Pruebas de funcionamiento

Se realizaron pruebas mediante cURL para comprobar las operaciones CRUD, las restricciones de validación y las respuestas HTTP en formato JSON.

También se verificó la persistencia de los datos mediante MongoDB Compass.

### 10. Alcance actual

El Backend funciona en un entorno local. La integración con el Frontend se realizará en la siguiente actividad. Esta versión no incorpora autenticación de usuarios.

### 11. Autor

Franklin Alfonso Oña Cruz

Universidad Técnica de Manabí

Tecnologías de la Información - Quinto semestre

Desarrollo de Sistemas Informáticos - Unidad IV

2026

### 12. Evidencias de funcionamiento

#### Consulta de rescates - GET

![Consulta de rescates](evidencias/get.png)

#### Registro de un rescate - POST

![Registro de rescate](evidencias/post.png)

#### Actualización de un rescate - PUT

![Actualización de rescate](evidencias/put.png)

#### Eliminación de un rescate - DELETE

![Eliminación de rescate](evidencias/delete.png)

#### Verificación en MongoDB Compass

![Documentos almacenados](evidencias/mongodb.png)
