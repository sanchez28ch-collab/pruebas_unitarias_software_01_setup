import express from 'express';

import {
    obtenerTareas,
    crearTarea
} from '../controllers/tareas.controller';

const router = express.Router();

// Consultar tareas
router.get('/tareas', obtenerTareas);

// Crear tareas
router.post('/tareas', crearTarea);

export default router;
