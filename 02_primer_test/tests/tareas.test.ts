import request from "supertest";
import app from "../src/app";

describe("GET /tareas", () => {

    it("Debe responder con un arreglo de tareas", async () => {

        const response = await request(app).get("/tareas");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toHaveProperty("titulo");
        expect(response.body[0]).toHaveProperty("completada");
        expect(response.body[0]).toHaveProperty("descripcion");
    });
});

describe("POST /tareas", () => {

    it("Debe crear una tarea correctamente", async () => {

        const nuevaTarea = {
            titulo: "Aprender TypeScript",
            descripcion: "Practicar pruebas automatizadas"
        };

        const response = await request(app)
            .post("/tareas")
            .send(nuevaTarea);

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.titulo).toBe(nuevaTarea.titulo);
        expect(response.body.descripcion).toBe(nuevaTarea.descripcion);
        expect(response.body.completada).toBe(false);

        // Comprobar que la tarea quedo guardada
        const consulta = await request(app).get("/tareas");

        expect(consulta.body).toContainEqual(response.body);
    });

    it.each([
        {
            caso: "sin titulo",
            cuerpo: { descripcion: "Descripcion de prueba" }
        },
        {
            caso: "sin descripcion",
            cuerpo: { titulo: "Tarea de prueba" }
        },
        {
            caso: "sin ambos campos",
            cuerpo: {}
        },
        {
            caso: "con titulo vacio",
            cuerpo: { titulo: "   ", descripcion: "Prueba" }
        },
        {
            caso: "con tipo de dato incorrecto",
            cuerpo: { titulo: "Prueba", descripcion: 123 }
        }
    ])("Debe rechazar una solicitud $caso", async ({ cuerpo }) => {

        const response = await request(app)
            .post("/tareas")
            .send(cuerpo);

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            mensaje: "El título y la descripción son obligatorios"
        });
    });
});
