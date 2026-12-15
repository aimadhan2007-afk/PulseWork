
import express from "express";

const Collegerouter = express.Router();

const students = [];

// GET - Get all students
Collegerouter.get("/", (req, res) => {
    res.status(200).json(students);
});

// GET - Get student by ID
Collegerouter.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            error: "Student not found"
        });
    }

    res.status(200).json(student);
});

// POST - Add a new student
Collegerouter.post("/", (req, res) => {
    const { name, email, dept } = req.body;

    if (!name || !email || !dept) {
        return res.status(400).json({
            error: "Name, email and dept are required"
        });
    }

    const student = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        email,
        dept
    };

    students.push(student);

    res.status(201).json(student);
});

// PUT - Update student by ID
Collegerouter.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const { name, email, dept } = req.body;

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            error: "Student not found"
        });
    }

    if (!name || !email || !dept) {
        return res.status(400).json({
            error: "Name, email and dept are required"
        });
    }

    student.name = name;
    student.email = email;
    student.dept = dept;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
});

// DELETE - Delete student by ID
Collegerouter.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1)[0];

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent
    });
});

export default Collegerouter;
