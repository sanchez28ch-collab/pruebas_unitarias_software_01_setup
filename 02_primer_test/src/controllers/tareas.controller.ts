import { Request, Response } from 'express';

// Tareas almacenadas temporalmente en memoria
const tareas = [
    {
        id: 1,
        titulo: "Estudiar pruebas",
        completada: false,
        descripcion: "Estudiar pruebas unitarias usando Jest"
    },
    {
        id: 2,
        titulo: "Hacer ejercicio",
        completada: true,
        descripcion: "Correr 30 minutos a 10km/h"
    },
];

// GET /tareas
export function obtenerTareas(req: Request, res: Response) {
    res.status(200).json(tareas);
}

// POST /tareas
export function crearTarea(req: Request, res: Response) {

    const { titulo, descripcion } = req.body ?? {};

    // Validar los datos recibidos
    if (
        typeof titulo !== "string" ||
        typeof descripcion !== "string" ||
        !titulo.trim() ||
        !descripcion.trim()
    ) {
        res.status(400).json({
            mensaje: "El título y la descripción son obligatorios"
        });
        return;
    }

    // Crear la nueva tarea
    const nuevaTarea = {
        id: tareas.length + 1,
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        completada: false
    };

    // Guardar la tarea en memoria
    tareas.push(nuevaTarea);

    // Responder con HTTP 201 Created
    res.status(201).json(nuevaTarea);
}
