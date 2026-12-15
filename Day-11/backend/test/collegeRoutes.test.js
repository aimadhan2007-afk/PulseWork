
import request from "supertest";
import app from "../server.js";

describe("College Student CRUD API", () => {

    // Clear existing students before every test
    beforeEach(async () => {
        const response = await request(app)
            .get("/api/collegeStudents");

        for (const student of response.body) {
            await request(app)
                .delete(`/api/collegeStudents/${student.id}`);
        }
    });

    // TEST 1: GET all students
    test("GET - should return all students", async () => {

        const response = await request(app)
            .get("/api/collegeStudents");

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual([]);

    });

    // TEST 2: POST a new student
    test("POST - should create a student", async () => {

        const response = await request(app)
            .post("/api/collegeStudents")
            .send({
                name: "Madhan",
                email: "madhan@gmail.com",
                dept: "CSE"
            });

        expect(response.statusCode).toBe(201);

        expect(response.body).toMatchObject({
            id: 1,
            name: "Madhan",
            email: "madhan@gmail.com",
            dept: "CSE"
        });

    });

    // TEST 3: POST validation
    test("POST - should reject missing fields", async () => {

        const response = await request(app)
            .post("/api/collegeStudents")
            .send({
                name: "Madhan"
            });

        expect(response.statusCode).toBe(400);

        expect(response.body.error).toBe(
            "Name, email and dept are required"
        );

    });

    // TEST 4: GET student by ID
    test("GET - should return student by ID", async () => {

        await request(app)
            .post("/api/collegeStudents")
            .send({
                name: "Madhan",
                email: "madhan@gmail.com",
                dept: "CSE"
            });

        const response = await request(app)
            .get("/api/collegeStudents/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Madhan");

    });

    // TEST 5: PUT update student
    test("PUT - should update student details", async () => {

        await request(app)
            .post("/api/collegeStudents")
            .send({
                name: "Madhan",
                email: "madhan@gmail.com",
                dept: "CSE"
            });

        const response = await request(app)
            .put("/api/collegeStudents/1")
            .send({
                name: "Madhan M",
                email: "new@gmail.com",
                dept: "AI&DS"
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.student).toMatchObject({
            name: "Madhan M",
            email: "new@gmail.com",
            dept: "AI&DS"
        });

    });

    // TEST 6: DELETE student
    test("DELETE - should delete student", async () => {

        await request(app)
            .post("/api/collegeStudents")
            .send({
                name: "Madhan",
                email: "madhan@gmail.com",
                dept: "CSE"
            });

        const response = await request(app)
            .delete("/api/collegeStudents/1");

        expect(response.statusCode).toBe(200);

        expect(response.body.message).toBe(
            "Student deleted successfully"
        );

    });

    // TEST 7: Student not found
    test("GET - should return 404 for invalid ID", async () => {

        const response = await request(app)
            .get("/api/collegeStudents/999");

        expect(response.statusCode).toBe(404);

        expect(response.body.error).toBe(
            "Student not found"
        );

    });

});
