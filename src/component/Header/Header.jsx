import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import './Header.css';

export default function Header() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <header className="header">
      <h1 className="logo">
        <img src='/assets/logo.png' />
      </h1>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <div class="header-right-button">
        <button className="get-id-button header-btn" onClick={() => {
          window.open(`https://wa.me/919999999999?text=hello`, "_blank")
        }}>
          Get Id
        </button>

        {/* <button className="header-btn" onClick={toggleTheme}>
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button> */}
      </div>
    </header>
  );
}