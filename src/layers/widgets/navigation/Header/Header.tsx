/// <reference types="vite-plugin-svgr/client" />
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "@/assets/img/cinema.svg?react";
import { AccountEntry } from "@/layers/features/auth";
import { MovieSearch } from "@/layers/features/search";
import { Button, Typography } from "@/layers/ui-kit";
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
    <header className={clsx("header", menuOpen && "header--menu-open")}>
      <Link to="/" className="header__logo">
        <Logo className="logo" />
      </Link>

      <div className="header__central-block">
        {menuOpen && (
          <Button
            variant="unstyled"
            className="header__menu-backdrop"
            type="button"
            aria-label="Закрыть меню"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <nav
          id="mobile-navigation"
          className={clsx(
            "header__navigation",
            menuOpen && "header__navigation--open",
          )}
          aria-label="Основное меню"
        >
          <NavLink
            to="/"
            className="header__link"
            onClick={() => setMenuOpen(false)}
          >
            <Typography tag="p" variant="nav-menu">
              Главная
            </Typography>
          </NavLink>
          <NavLink
            to="/genres"
            className="header__link"
            onClick={() => setMenuOpen(false)}
          >
            <Typography tag="p" variant="nav-menu">
              Жанры
            </Typography>
          </NavLink>
          <div className="header__mobile-account">
            <AccountEntry mobileMenu onSignInClick={() => setMenuOpen(false)} />
          </div>
        </nav>

        <MovieSearch />
      </div>

      <AccountEntry />
      <Button
        variant="unstyled"
        className="header__menu-button"
        type="button"
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
        aria-controls="mobile-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="header__menu-icon" aria-hidden="true" />
      </Button>
    </header>
  );
};

export default Header;
