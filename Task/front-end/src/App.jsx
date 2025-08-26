import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UserForm from "./components/AddUser";
import ListUser from "./components/ListUser";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ marginLeft: "200px", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-user" element={<UserForm />} />
          <Route path="/edit-user/:id" element={<UserForm />} />
          <Route path="/list-user" element={<ListUser />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
