import { NavLink } from "react-router-dom";
import Dropdown from "../Dropdown/Dropdown";
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_NUMBER, INDOOR_SPORTS_CARDS, SPORTS_CARDS} from "../../constants/site";
import { goToWhatsapp } from '../../utils/common';
import "./Header.css";


export default function Header() {
  const message = encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE);
  const gameList = [...SPORTS_CARDS, ...INDOOR_SPORTS_CARDS].map((data, index) => ({
    label: data.title, onClick: (i) => goToWhatsapp(WHATSAPP_NUMBER, i.value), value: data.code, id: index,
  }));

  
  return (
    <>
      <header className="header">
      
        <div className="logo">
          <img src="/assets/m-logo.png" alt="SouthBazzi logo" />
          <div id="header-menu-bar"></div>
        </div>

       <div className="nav-section">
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
              items={gameList}
              showDividers={true}
            />

            <button
              type="button"
              className="header-signup-btn"
              onClick={() => {
                goToWhatsapp(WHATSAPP_NUMBER, message);
              }}
            >
              Get Id
            </button>
          </div>
       </div>
      </header>
    </>
  );
}