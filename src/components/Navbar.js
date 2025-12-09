import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MyPortfolio</div>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
         <Link to="/Products">Products</Link>
           <Link to="/User">User</Link>
      </div>
    </nav>
  );
}

export default Navbar;
