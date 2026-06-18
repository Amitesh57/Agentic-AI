import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get(
      "http://localhost:5000/users"
    );

    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async () => {
    if (editId) {
      await axios.put(
        `http://localhost:5000/users/${editId}`,
        {
          name,
        }
      );

      alert("User Updated");

      setEditId(null);
    } else {
      await axios.post(
        "http://localhost:5000/users",
        {
          name,
        }
      );

      alert("User Added");
    }

    setName("");

    fetchUsers();
  };

  const deleteUser = async (id) => {
    await axios.delete(
      `http://localhost:5000/users/${id}`
    );

    fetchUsers();
  };

  const editUser = (user) => {
    setName(user.name);
    setEditId(user.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addUser}>
        {editId ? "Update User" : "Add User"}
      </button>

      <h2>User List</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}

            <button
              onClick={() =>
                editUser(user)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                deleteUser(user.id)
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;