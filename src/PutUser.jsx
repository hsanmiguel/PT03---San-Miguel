import React, { useState } from "react";
import Nav from "./Nav";

const PutUser = () => {
  const [userId, setUserId] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: newUsername, password: newPassword }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (err) {
      setResult('Error: ' + err);
    }
  };

  return (
    <>
      <Nav />
      <form id="putUserForm" onSubmit={handleSubmit}>
        <input
          type="text"
          id="updateUserId"
          placeholder="Enter user id to fully update"
          required
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <input
          type="text"
          id="newUsername"
          placeholder="Enter new username"
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
        />
        <input
          type="password"
          id="newPassword"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button type="submit">Fully update</button>
      </form>
      <div id="updateResult">{result}</div>
    </>
  );
};

export default PutUser;
