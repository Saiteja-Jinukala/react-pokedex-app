import React from "react";
import viteLogo from "../assets/logo.jpeg";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <div className="navbar">

      {/* Logo */}
      <img src={viteLogo} alt="logo not found" />

      {/* Navigation */}
      <ul>

        <Link to="/">All</Link>

        <Link to="/fire">Fire</Link>

        <Link to="/water">Water</Link>

        <Link to="/grass">Grass</Link>

        <Link to="/electric">Electric</Link>

      </ul>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

    </div>
  );
}

export default Navbar;