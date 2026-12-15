import request from "supertest";
import app from "../server.js";

test("testing the student route", async () => {
  const response = await request(app).get("/api/students");
  expect(response.status).toBe(200);
  expect(response.body).toEqual([]);
});

test("testing the student route with post", async () => {
  const newStudent = { name: "John Doe", email: "john.doe@example.com" };
  const response = await request(app).post("/api/students").send(newStudent);
  expect(response.status).toBe(201);
  expect(response.body).toEqual({ id: 1, ...newStudent });
});
