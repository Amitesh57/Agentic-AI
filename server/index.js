const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary storage
let users = [];

// Register API
app.post("/register", (req, res) => {
  const { name, password } = req.body;

  const userExists = users.find((user) => user.name === name);

  if (userExists) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  users.push({ name, password });

  res.json({
    message: "Registration Successful",
  });
});

// Login API
app.post("/login", (req, res) => {
  const { name, password } = req.body;

  const user = users.find(
    (user) => user.name === name && user.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid Credentials",
    });
  }

  res.json({
    message: "Login Successful",
  });
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});