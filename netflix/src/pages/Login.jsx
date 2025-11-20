import React, { useState } from "react";
import Modal from "../components/Modal";

export default function Login() {
  const admin = { username: "admin", password: "admin123" };
  const user = { username: "user", password: "user123" };

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMsg, setModalMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === admin.username && password === admin.password) {
      setModalMsg("Welcome Admin");
      setShowModal(true);

      setTimeout(() => {
        setShowModal(false);
        window.location.href = "/admin";
      }, 1500);
    }
    else if (username === user.username && password === user.password) {
      setModalMsg("You are verified as a User");
      setShowModal(true);

      setTimeout(() => {
        setShowModal(false);
        window.location.href = "/user";
      }, 1500);
    }
    else {
      setModalMsg("Invalid Credentials");
      setShowModal(true);

      setTimeout(() => setShowModal(false), 1500);
    }
  };

  return (
  <div className="login-bg">
    <div className="login-container">
      <h1>Sign In</h1>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username"
          onChange={(e) => setUsername(e.target.value)} />

        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button type="submit">Sign In</button>
      </form>

      {showModal && <Modal message={modalMsg} />}
    </div>
  </div>
);

}
