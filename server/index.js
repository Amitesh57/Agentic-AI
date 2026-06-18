const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];

// Home
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// Read
app.get("/users", (req, res) => {
  res.json(users);
});

// Create
app.post("/users", (req, res) => {
  const user = {
    id: Date.now(),
    name: req.body.name,
  };

  users.push(user);

  res.json({
    message: "User Added",
    user,
  });
});

// Update
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  users = users.map((user) =>
    user.id === id
      ? { ...user, name: req.body.name }
      : user
  );

  res.json({
    message: "User Updated",
  });
});

// Delete
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  users = users.filter(
    (user) => user.id !== id
  );

  res.json({
    message: "User Deleted",
  });
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});