/// <reference types="vite-plugin-svgr/client" />
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "../../../assets/img/cinema.svg?react";
import Account from "../../Common/Account/Account";
import InputSearch from "../../Common/InputSearch/InputSearch";
import "./Header.scss";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        <Logo className="logo" />
      </Link>

      <div className="header__central-block">
        <nav
          id="mobile-navigation"
          className={`header__navigation${menuOpen ? " header__navigation--open" : ""}`}
          aria-label="Основное меню"
        >
          <NavLink
            to="/"
            className="header__link"
            onClick={() => setMenuOpen(false)}
          >
            Главная
          </NavLink>
          <NavLink
            to="/genres"
            className="header__link"
            onClick={() => setMenuOpen(false)}
          >
            Жанры
          </NavLink>
        </nav>

        <InputSearch />
      </div>

      <Account />
      <button
        className="header__menu-button"
        type="button"
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
        aria-controls="mobile-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="header__menu-icon" aria-hidden="true" />
      </button>
    </header>
  );
};

export default Header;
