import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/users";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    sex: "",
    language: [],
    intro: "",
    phone: "",
    address: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, multiple, options } = e.target;

    if (multiple) {
      // for multi select
      const selectedValues = Array.from(options)
        .filter((opt) => opt.selected)
        .map((opt) => opt.value);
      setForm({ ...form, [name]: selectedValues });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post(API_URL, form);
      }

      // reset form
      setForm({
        name: "",
        email: "",
        age: "",
        sex: "",
        language: [],
        intro: "",
        phone: "",
        address: "",
      });

      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit user
  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      age: user.age,
      sex: user.sex,
      language: user.language || [],
      intro: user.intro,
      phone: user.phone,
      address: user.address,
    });
    setEditingId(user._id);
  };

  // Delete user
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>User Management</h1>

      {/* User Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />
        <br />

        {/* Radio for sex */}
        <label>
          <input
            type="radio"
            name="sex"
            value="Male"
            checked={form.sex === "Male"}
            onChange={handleChange}
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            name="sex"
            value="Female"
            checked={form.sex === "Female"}
            onChange={handleChange}
          />
          Female
        </label>
        <label>
          <input
            type="radio"
            name="sex"
            value="Other"
            checked={form.sex === "Other"}
            onChange={handleChange}
          />
          Other
        </label>
        <br />

        {/* Multi select for language */}
        <select
          name="language"
          multiple
          value={form.language}
          onChange={handleChange}
        >
          <option value="Tamil">Tamil</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Telugu">Telugu</option>
        </select>
        <br />

        <input
          type="text"
          name="intro"
          placeholder="Intro"
          value={form.intro}
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
        <br />

        <button type="submit">{editingId ? "Update" : "Add"} User</button>
      </form>

      {/* User List */}
      <h2>All Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <strong>{user.name}</strong> ({user.email}) - {user.age} years
            <br />
            {user.sex} | {user.language?.join(", ")} | {user.phone}
            <br />
            {user.address}
            <br />
            <em>Intro: {user.intro}</em>
            <br />
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
