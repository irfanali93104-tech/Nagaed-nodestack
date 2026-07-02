const express = require("express");
const connectDB = require("./db");
const User = require("./User");

const app = express();
app.use(express.json());

// connect database
connectDB();

// GET all users
app.get("/api/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// GET user by id
app.get("/api/users/:id", async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).send("User not found");
    res.json(user);
});

// CREATE user
app.post("/api/users", async (req, res) => {
    const user = await User.create({
        name: req.body.name,
        email: req.body.email
    });
    res.status(201).json(user);
});

// UPDATE user
app.put("/api/users/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        {
            name: req.body.name,
            email: req.body.email
        },
        { new: true }
    );

    if (!user) return res.status(404).send("User not found");
    res.json(user);
});

// DELETE user
app.delete("/api/users/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

app.listen(3000, () => console.log("Server running on port 3000"));
