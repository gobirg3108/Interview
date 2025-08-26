import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const API = "http://localhost:5000/api/users";

function AddUser() {
  const navigate = useNavigate();
  const { id } = useParams(); // if id present => editing
  const [form, setForm] = useState({
    name: "",
    region: "",
    hobbies: "",
    favoriteCountry: [],
    image: null,
  });

  // Fetch existing user if editing

  useEffect(() => {
    if (id) {
      axios
        .get(`${API}/${id}`)
        .then((res) => {
          setForm({
            name: res.data.name,
            region: res.data.region,
            hobbies: res.data.hobbies,
            favoriteCountry: res.data.favoriteCountry || [],
            image: null,
          });
        })
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, type, value, multiple, options, files } = e.target;
    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else if (multiple) {
      const selectedValues = Array.from(options)
        .filter((opt) => opt.selected)
        .map((opt) => opt.value);
      setForm({ ...form, [name]: selectedValues });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        if (key === "favoriteCountry") {
          form.favoriteCountry.forEach((fvrt) =>
            formData.append("favoriteCountry", fvrt)
          );
        } else {
          if (form[key] !== null) formData.append(key, form[key]);
        }
      });

      if (id) {
        // update
        await axios.put(`${API}/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("User updated successfully!");
      } else {
        // create
        await axios.post(API, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("User created successfully!");
      }

      navigate("/list-user");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{id ? "Edit User" : "Add User"}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name :{" "}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <br /> <br />
        <label>
          Region :{" "}
          <select name="region" value={form.region} onChange={handleChange}>
            <option>Select</option>
            <option value="India">India</option>
            <option value="Italy">Italy</option>
            <option value="Denmark">Denmark</option>
          </select>
        </label>
        <br /> <br />
        <label>
          Hobbies :{" "}
          <input
            type="text"
            name="hobbies"
            value={form.hobbies}
            onChange={handleChange}
          />
        </label>
        <br /> <br />
        <label> Favorite Country : </label>
        <select
          name="favoriteCountry"
          value={form.favoriteCountry}
          onChange={handleChange}
          multiple
          style={{ margin: 10 }}
        >
          <option value="Singapore">Singapore</option>
          <option value="Brazil">Brazil</option>
          <option value="Spain">Spain</option>
        </select>
        <br /> <br />
        <label> Profile Photo : </label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />
        <br /> <br />
        <button type="submit">{id ? "Update User" : "Add User"}</button>
      </form>
    </div>
  );
}

export default AddUser;
