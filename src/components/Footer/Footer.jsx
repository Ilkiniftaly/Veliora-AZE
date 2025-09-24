import React from "react";
import { useTranslation } from "react-i18next";

import "./Footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>Veliora AZE</h3>
          <p className="footer-description">{t("footer.veliora")}</p>
        </div>

        <div style={{ textAlign: "center" }} className="footer-links">
          <h4>{t("footer.contact")}</h4>
          <ul>
            <li>
              {t("footer.footer-email")}:&nbsp;&nbsp;
              <a href="mailto:contact@veliora.com">contact@veliora.com</a>
            </li>
            <li>
              {t("footer.footer-phone")}:&nbsp;&nbsp;
              <a href="tel:+994501234567">+994 99 880 04 28</a>
            </li>
            <li>{t("footer.footer-address")}</li>
          </ul>
        </div>

        <div style={{ textAlign: "center" }} className="footer-social">
          <h4>{t("footer.sosial-media")}</h4>
          <ul>
            <li>
              <a
                style={{ textAlign: "left" }}
                href="https://www.tiktok.com/@veliora.az?lang=az"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-tiktok"></i>TikTok
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/veliora.az/?next=%2F"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-instagram"></i>Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div style={{ textAlign: "center" }} className="footer-bottom">
        <p>&copy; 2025 Veliora AZE. {t("footer.rights")}</p>
        <p className="developer">
          Developed by{" "}
          <a
            href="https://www.yourdeveloperprofile.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ilkin Niftaliyev
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
