import React from "react";
import "./Header.css";
import { HeaderProps } from "../PropsTypes";
import { Link } from "react-router-dom";

const Header: React.FC<HeaderProps> = ({ name, role }) => {
  return (
    <div>
      <header className="portfolio-header">
        <div className="header-content">
          <h1>{name}</h1>
          <p className="role">{role}</p>
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/project">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
    </div>
  );
};

export default Header;
