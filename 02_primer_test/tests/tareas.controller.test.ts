import { Request, Response } from "express";
import { crearTarea } from "../src/controllers/tareas.controller";

describe("Controlador crearTarea con mocks y stubs", () => {

    it("Debe rechazar datos invalidos sin utilizar un servidor", () => {

        // Stub: peticion simulada con datos controlados
        const stubRequest = {
            body: {
                titulo: ""
            }
        } as Request;

        // Mocks: funciones que registran sus llamadas
        const mockStatus = jest.fn();
        const mockJson = jest.fn();

        const mockResponse = {
            status: mockStatus,
            json: mockJson
        } as unknown as Response;

        mockStatus.mockReturnValue(mockResponse);

        // Ejecutar directamente el controlador
        crearTarea(stubRequest, mockResponse);

        // Verificar las interacciones
        expect(mockStatus).toHaveBeenCalledTimes(1);
        expect(mockStatus).toHaveBeenCalledWith(400);

        expect(mockJson).toHaveBeenCalledTimes(1);
        expect(mockJson).toHaveBeenCalledWith({
            mensaje: "El título y la descripción son obligatorios"
        });
    });
});
