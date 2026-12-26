// Importación de la biblioteca Express
const express = require("express");

// Importación de la biblioteca Mongoose
const mongoose = require("mongoose");

// Creación de la aplicación
const app = express();

// Definición del puerto del servidor
const PORT = 3000;

// Conexión con la base de datos MongoDB
mongoose.connect("mongodb://localhost:27017/rescate_animal")
    .then(() => {
        console.log("Conexión exitosa con MongoDB");
    })
    .catch((error) => {
        console.error("Error de conexión con MongoDB:", error);
    });

// Definición del esquema de rescates
const rescateSchema = new mongoose.Schema({

    // Título del caso de rescate
    titulo: {
        type: String,
        required: true
    },

    // Descripción del caso
    descripcion: {
        type: String,
        required: true
    },

    // Categoría del animal
    categoria: {
        type: String,
        required: true,
        enum: ["Perro", "Gato", "Silvestre"]
    },

    // Nivel de urgencia del rescate
    urgencia: {
        type: String,
        required: true,
        enum: ["Alta", "Media", "Baja"]
    },

    // Estado actual del rescate
    estado: {
        type: String,
        required: true,
        enum: ["Rescatado", "En Tratamiento", "En Adopción", "Adoptado"]
    }
});
// Creación del modelo asociado a la colección Rescates
const Rescate = mongoose.model("Rescate", rescateSchema, "Rescates");

// Configuración para recibir datos en formato JSON
app.use(express.json());

// Ruta principal del servidor
app.get("/", (req, res) => {
    res.send("Servidor del Sistema de Rescate Animal funcionando");
});

// GET: Consultar todos los rescates registrados
app.get("/api/rescates", async (req, res) => {
    try {

        // Consultar los documentos almacenados en MongoDB
        const rescates = await Rescate.find();

        // Enviar los resultados en formato JSON
        res.status(200).json(rescates);

    } catch (error) {

        // Controlar posibles errores durante la consulta
        res.status(500).json({
            mensaje: "Error al consultar los rescates"
        });
    }
});

// GET: Consultar un rescate mediante su ID
app.get("/api/rescates/:id", async (req, res) => {
    try {

        // Buscar el documento mediante su identificador
        const rescate = await Rescate.findById(req.params.id);

        // Comprobar si el rescate existe
        if (!rescate) {
            return res.status(404).json({
                mensaje: "Rescate no encontrado"
            });
        }

        // Enviar el documento en formato JSON
        res.status(200).json(rescate);

    } catch (error) {

        // Controlar errores del identificador
        if (error.name === "CastError") {
            return res.status(400).json({
                mensaje: "Identificador no válido"
            });
        }

        // Controlar errores internos del servidor
        res.status(500).json({
            mensaje: "Error al consultar el rescate"
        });
    }
});

// POST: Registrar un nuevo rescate
app.post("/api/rescates", async (req, res) => {
    try {

        // Crear y guardar el nuevo rescate en MongoDB
        const nuevoRescate = await Rescate.create(req.body);

        // Enviar el documento registrado en formato JSON
        res.status(201).json(nuevoRescate);

    } catch (error) {

        // Controlar errores de validación
        if (error.name === "ValidationError") {
            return res.status(400).json({
                mensaje: "Datos del rescate no válidos",
                error: error.message
            });
        }

        // Controlar posibles errores internos del servidor
        res.status(500).json({
            mensaje: "Error al registrar el rescate"
        });
    }
});

// PUT: Actualizar un rescate existente
app.put("/api/rescates/:id", async (req, res) => {
    try {

        // Buscar y actualizar el rescate mediante su ID
        const rescateActualizado = await Rescate.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        // Comprobar si el rescate existe
        if (!rescateActualizado) {
            return res.status(404).json({
                mensaje: "Rescate no encontrado"
            });
        }

        // Enviar el documento actualizado
        res.status(200).json(rescateActualizado);

    } catch (error) {

        // Controlar errores de validación o identificador
        if (error.name === "ValidationError" ||
            error.name === "CastError") {
            return res.status(400).json({
                mensaje: "Datos o identificador no válidos",
                error: error.message
            });
        }

        // Controlar errores internos del servidor
        res.status(500).json({
            mensaje: "Error al actualizar el rescate"
        });
    }
});

// DELETE: Eliminar un rescate existente
app.delete("/api/rescates/:id", async (req, res) => {
    try {

        // Buscar y eliminar el rescate mediante su ID
        const rescateEliminado = await Rescate.findByIdAndDelete(
            req.params.id
        );

        // Comprobar si el rescate existe
        if (!rescateEliminado) {
            return res.status(404).json({
                mensaje: "Rescate no encontrado"
            });
        }

        // Confirmar la eliminación del documento
        res.status(200).json({
            mensaje: "Rescate eliminado correctamente"
        });

    } catch (error) {

        // Controlar errores del identificador
        if (error.name === "CastError") {
            return res.status(400).json({
                mensaje: "Identificador no válido"
            });
        }

        // Controlar errores internos del servidor
        res.status(500).json({
            mensaje: "Error al eliminar el rescate"
        });
    }
});

// Inicio del servidor
app.listen(PORT, () => {
    console.log("Servidor ejecutándose en http://localhost:" + PORT);
});
