const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de Cafetería Nanacao", () => {

    // 1. Testea que la ruta GET /cafes devuelve un status code 200 y el tipo de dato recibido es un arreglo con por lo menos 1 objeto.

    it("se espera q retorne status 200 y un arreglo con al menos un objeto en GET /cafes", async () => {
        const response = await request(server).get("/cafes").send();
        
        expect(response.statusCode).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toBeInstanceOf(Object);
    });

    // 2. Comprueba que se obtiene un código 404 al intentar eliminar un café con un id que no existe.
    it("Se espera que retorne un error 404 al intentar eliminar un café con un id inexistente", async () => {
        const jwt = "token-de-prueba"; 
        const idInexistente = 999;
        
        const response = await request(server)
            .delete(`/cafes/${idInexistente}`)
            .set("Authorization", jwt) // Agregamos el header requerido
            .send();
            
        expect(response.statusCode).toBe(404);
    });

    // 3. Prueba que la ruta POST /cafes agrega un nuevo café y devuelve un código 201.
    it("Deberia agregar un nuevo café y retornar un status 201 en POST /cafes", async () => {
        const nuevoCafe = { id: 5, nombre: "Espresso" };
        
        const response = await request(server)
            .post("/cafes")
            .send(nuevoCafe);
            
        expect(response.statusCode).toBe(201);
        expect(response.body).toContainEqual(nuevoCafe);
    });

    // 4. Prueba que la ruta PUT /cafes devuelve un status code 400 si intentas actualizar un 
    //    café enviando un id en los parámetros que sea diferente al id dentro del payload.
    
    it("Debería retornar un status 400 si el id del parámetro es diferente al id del payload", async () => {
        const idParametro = 1;
        const cafeActualizado = { id: 2, nombre: "Latte" }; 
        
        const response = await request(server)
            .put(`/cafes/${idParametro}`)
            .send(cafeActualizado);
            
        expect(response.statusCode).toBe(400);
    });

});