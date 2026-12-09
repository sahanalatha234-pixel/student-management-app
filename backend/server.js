

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Student Management API is running!");
});

// Get all students
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Add a student
app.post("/students", (req, res) => {
    const { name, email, department, phone } = req.body;

    db.query(
        "INSERT INTO students (name, email, department, phone) VALUES (?, ?, ?, ?)",
        [name, email, department, phone],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.status(201).json({
                message: "Student added successfully!",
                id: result.insertId
            });
        }
    );
});

// Update a student
app.put("/students/:id", (req, res) => {
    const { name, email, department, phone } = req.body;

    db.query(
        "UPDATE students SET name=?, email=?, department=?, phone=? WHERE id=?",
        [name, email, department, phone, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Student updated successfully!" });
        }
    );
});

// Delete a student
app.delete("/students/:id", (req, res) => {
    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Student deleted successfully!" });
        }
    );
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
