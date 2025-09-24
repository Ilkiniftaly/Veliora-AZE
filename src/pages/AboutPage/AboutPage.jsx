import { useTranslation } from "react-i18next";

import "./AboutPage.css";

function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="about-page-container">
      <h1 className="about-title">{t("aboutPage.title-one")}</h1>

      <div className="about-content">
        <div className="about-section">
          <h2 className="section-title">{t("aboutPage.title-one")}</h2>
          <p className="section-description">{t("aboutPage.content-one")}</p>
        </div>

        <div className="about-section">
          <h2 className="section-title">{t("aboutPage.title-two")}</h2>
          <p className="section-description">{t("aboutPage.content-two")}</p>
        </div>

        <div className="about-section">
          <h2 className="section-title">{t("aboutPage.title-three")}</h2>
          <p className="section-description">
            <div>{t("aboutPage.content-three.text-one")}</div>
            <div>{t("aboutPage.content-three.text-two")}</div>
            <div>{t("aboutPage.content-three.text-three")}</div>
            <div>{t("aboutPage.content-three.text-four")}</div>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
