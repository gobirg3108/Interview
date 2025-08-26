import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API = "http://localhost:5000/api/users";

function ListUser() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchUsers();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>All Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            {user.image && (
              <img
                src={`http://localhost:5000/${user.image}`}
                alt={user.name}
                width="100"
              />
            )}
            <br />
            <b>{user.name}</b> <br /> <p>Region : {user.region}</p>
            <p>Hobbies : {user.hobbies} </p>
            <p>Favorite Country : {user.favoriteCountry?.join(", ")}</p>
            <br />
            <Link to={`/edit-user/${user._id}`}>
              <button style={{ margin: 10 }}>Edit</button>
            </Link>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListUser;
