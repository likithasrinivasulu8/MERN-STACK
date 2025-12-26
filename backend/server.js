const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./src/models/user");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/likitha")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error(err));

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.post("/user", async (req, res) => {
    try {
        const data = req.body;
        const newUser = await User.create(data);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.listen(5000, () => {
    console.log("Server Started at port 5000");
});