import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import College from "./app.js";
import CollegeRoutes from "./routes/collegeRoutes.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
    .then(() => console.log("MongoDB Connected"))
    .catch((error) => console.log(error));

// College routes
app.use("/api/college", CollegeRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

// // Array to store student data
// let students = [
//     { id: 1, name: "Keshav", age: 19, department: "CSE" },
//     { id: 2, name: "Madhan", age: 19, department: "AI&DS" }
// ];

// let nextId = 3;

// // HOME ROUTE
// app.get("/", (req, res) => {
//     res.send("Student Management API is running");
// });

// // CREATE - Add student
// app.post("/students", (req, res) => {
//     const { name, age, department } = req.body;

//     if (!name || age === undefined || !department) {
//         return res.status(400).json({
//             message: "Name, age and department are required"
//         });
//     }

//     const newStudent = {
//         id: nextId++,
//         name,
//         age,
//         department
//     };

//     students.push(newStudent);

//     res.status(201).json({
//         message: "Student added successfully",
//         student: newStudent
//     });
// });

// // READ - Get all students
// app.get("/students", (req, res) => {
//     res.status(200).json(students);
// });

// // READ - Get student by ID
// app.get("/students/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const student = students.find(s => s.id === id);

//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     res.status(200).json(student);
// });

// // UPDATE - Update student
// app.put("/students/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const student = students.find(s => s.id === id);

//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     const { name, age, department } = req.body;

//     if (!name || age === undefined || !department) {
//         return res.status(400).json({
//             message: "Name, age and department are required"
//         });
//     }

//     student.name = name;
//     student.age = age;
//     student.department = department;

//     res.status(200).json({
//         message: "Student updated successfully",
//         student
//     });
// });

// // DELETE - Delete student
// app.delete("/students/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const index = students.findIndex(s => s.id === id);

//     if (index === -1) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     const deletedStudent = students[index];

//     students.splice(index, 1);

//     res.status(200).json({
//         message: "Student deleted successfully",
//         student: deletedStudent
//     });
// });

// // Start server
// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });