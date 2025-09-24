import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useTranslation } from "react-i18next";

function Navbar({ darkMode, setDarkMode }) {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const languages = ["az", "en", "ru"];
    const currentIndex = languages.indexOf(i18n.language);
    const nextLang = languages[(currentIndex + 1) % languages.length];
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav className="navbar">
      <h1>
        <Link to="/" className="logo">
          Veliora
        </Link>
      </h1>

      <ul className="nav-links">
        <li>
          <Link to="/category-page">{t("navbar.categories")}</Link>
        </li>
        <li>
          <Link to="/about">{t("navbar.about")}</Link>
        </li>
        <li>
          <Link to="/contact">{t("navbar.contact")}</Link>
        </li>
      </ul>

      <div className="navbar-actions">
        <input className="search" placeholder={t("navbar.search")} />

        <button onClick={toggleLanguage} className="language-btn">
          {i18n.language.toUpperCase()}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
