import React from "react";
import { Link } from "react-router-dom";

const Nav = () => (
  <nav>
    <h3>Hello World!</h3>
    <Link to="/post">POST</Link>
    <Link to="/get">GET</Link>
    <Link to="/patch">PATCH</Link>
    <Link to="/put">PUT</Link>
    <Link to="/delete">DELETE</Link>
  </nav>
);

export default Nav;
