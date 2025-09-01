import React, { useState } from "react";
import Nav from "./Nav";

const GetUser = () => {
  const [userCode, setUserCode] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${userCode}`);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (err) {
      setResult('Error: ' + err);
    }
  };

  return (
    <>
      <Nav />
      <form id="getUserForm" onSubmit={handleSubmit}>
        <input
          type="text"
          id="userCode"
          placeholder="Enter 6 digits code to fetch"
          value={userCode}
          onChange={(e) => setUserCode(e.target.value)}
        />
        <button type="submit">Get User</button>
      </form>
      <div id="result">{result}</div>
    </>
  );
};

export default GetUser;
