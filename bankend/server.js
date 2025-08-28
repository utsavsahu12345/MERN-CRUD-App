const express = require("express");
const cors = require("cors");       
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./userModel"); 

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.URL)
  .then(() => {
    console.log("connected successfully");
    app.listen(process.env.PORT || 3000);
  })
  .catch((e) => {
    console.log(e);
  });

app.post("/", async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const userAdded = await User.create({ name, email, age });
    res.status(201).json(userAdded);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message }); 
  }
});

app.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});
// DELETE
app.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    res.json(deletedUser);
  } catch (err) {
    res.status(500).json({ error: "Deletion failed" });
  }
});

// GET one user by ID (for edit pre-fill, optional)
app.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ error: "User not found" });
  }
});

// PUT (update) user
app.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

