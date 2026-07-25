require("dotenv").config();

const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

// dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Custom Logger Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
}); 

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

// GET /
app.get("/", (req, res) => {
    res.send("My Week 2 API!");
});

// POST /user
app.post("/user", (req, res) => {
    const { name, email } = req.body || {};

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    res.status(201).json({ message: `Hello ${name}!`, email });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
    const { id } = req.params;
    res.send(`User ID: ${id}`);
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});