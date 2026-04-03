import { Link } from "react-router-dom";
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../../constants/site";
import "./Header.css";

export default function Header() {
  const message = encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <header className="header">
      <h1 className="logo">
        <img src="/assets/logo.png" alt="South-B logo" />
      </h1>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <div className="header-right-button">
        <button
          type="button"
          className="get-id-button header-btn"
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