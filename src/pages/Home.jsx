import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import PageView from "../component/PageView/PageView";
import OptionList from "../component/OptionList/OptionList";
import { SPORTS_CARDS, INDOOR_SPORTS_CARDS, WHATSAPP_NUMBER } from '../constants/site';
import useWindowSize from '../hooks/useWindowResizeHook';
import { goToWhatsapp } from "../utils/common";


const SIDEBAR_ITEMS = [...SPORTS_CARDS, ...INDOOR_SPORTS_CARDS].map((data, index) => ({
  label: data.title, onClick: (i) => goToWhatsapp(WHATSAPP_NUMBER, i.value), value: data.code, id: index
}));


export default function Home() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [element, setElement] = useState();

  const size = useWindowSize();

  const handleFilterItemClick = useCallback((item) => {
    item.onClick?.(item);
    setMobileFiltersOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileFiltersOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileFiltersOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileFiltersOpen]);

  useEffect(() => {
    if (mobileFiltersOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFiltersOpen]);

  useEffect(() => {
    size.width < 768 ? setElement(document.getElementById("header-menu-bar")): setElement(document?.getElementById("menu-bar"));
  }, [size.width]);

  const menuBar = (<div className="home-mobile-bar">
    <button
      type="button"
      className="home-mobile-bar__toggle"
      aria-expanded={mobileFiltersOpen}
      aria-controls="home-mobile-filters-panel"
      onClick={() => setMobileFiltersOpen((open) => !open)}
    >
     <span className="home-mobile-bar__toggle-content">
      <span className="home-mobile-bar__icon" aria-hidden>
          ☰
        </span>
     </span>
    </button>
  </div>
);

  return (
    <div className="home-page">
      <div id="menu-bar"></div>
      {element && createPortal(menuBar, element)}
      <div className="home-layout">
        <aside className="home-sidebar" aria-label="Sports filter">
          <OptionList
            items={SIDEBAR_ITEMS}
            showDividers
            listRole="list"
            onItemClick={handleFilterItemClick}
            id="side-bar-options"
          />
        </aside>
        <div className="home-main">
          <PageView />
        </div>
      </div>

      {mobileFiltersOpen ? (
        <div
          className="home-mobile-overlay"
          role="presentation"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            id="home-mobile-filters-panel"
            className="home-mobile-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Sports filter"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="home-mobile-panel__header">
              <span className="home-mobile-panel__title">Sports</span>
              <button
                type="button"
                className="home-mobile-panel__close"
                aria-label="Close menu"
                onClick={() => setMobileFiltersOpen(false)}
              >
                ×
              </button>
            </div>
            <OptionList
              items={SIDEBAR_ITEMS}
              showDividers
              listRole="list"
              className="home-mobile-panel__list"
              onItemClick={handleFilterItemClick}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
