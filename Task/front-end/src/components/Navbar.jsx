import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        width: "200px",
        height: "100vh",
        background: "#2c3e50",
        color: "#fff",
        position: "fixed",
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      <h2 style={{ color: "#ecf0f1", marginBottom: "30px" }}>User App</h2>
      <Link
        to="/"
        style={{
          color: "#ecf0f1",
          marginBottom: "15px",
          textDecoration: "none",
        }}
      >
        Home
      </Link>
      <Link
        to="/add-user"
        style={{
          color: "#ecf0f1",
          marginBottom: "15px",
          textDecoration: "none",
        }}
      >
        Add User
      </Link>
      <Link
        to="/list-user"
        style={{
          color: "#ecf0f1",
          marginBottom: "15px",
          textDecoration: "none",
        }}
      >
        List Users
      </Link>
    </div>
  );
}

export default Navbar;
