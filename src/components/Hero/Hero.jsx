import React from "react";
import { useTranslation } from "react-i18next";

import "./Hero.css";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-content">
        <h2>{t("hero.welcome")}</h2>
        <p>{t("hero.description")}</p>
        <button>{t("hero.collection")}</button>
      </div>
    </section>
  );
}

export default Hero;
