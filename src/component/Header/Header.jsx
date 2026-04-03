import { NavLink } from "react-router-dom";
import Dropdown from "../Dropdown/Dropdown";
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../../constants/site";
import "./Header.css";

export default function Header() {
  const message = encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <header className="header">
      <h1 className="logo">
        <img src="/assets/m-logo.png" alt="SouthBazzi logo" />
      </h1>

      <nav className="header-nav" aria-label="Primary">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `header-nav-link ${isActive ? "header-nav-link--active" : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `header-nav-link ${isActive ? "header-nav-link--active" : ""}`
          }
        >
          About
        </NavLink>
      </nav>

      <div className="header-actions">
      <Dropdown
          label="Sports"
          items={[
            "Cricket",
            { label: "Football", onClick: () => console.log("football") },
          ]}
        />

        <button
          type="button"
          className="header-signup-btn"
          onClick={() => {
            window.open(
              `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
              "_blank",
              "noopener,noreferrer",
            );
          }}
        >
          Get Id
        </button>
      </div>
    </header>
  );
}