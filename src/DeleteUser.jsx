import React, { useState } from "react";
import Nav from "./Nav";
import './App.css';

const DeleteUser = () => {
  const [userId, setUserId] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${userId}`, {
        method: 'DELETE',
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
      <form id="deleteUserForm" onSubmit={handleSubmit}>
        <input
          type="text"
          id="deleteUserID"
          placeholder="Enter ID to delete user"
          required
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button type="submit">Delete User</button>
      </form>
      <div id="result">{result}</div>
    </>
  );
};

export default DeleteUser;
