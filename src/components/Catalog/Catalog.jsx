import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import data from "../../data/db.json";

import "./Catalog.css";

function Catalog() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) ref.addEventListener("scroll", checkScroll);
    return () => {
      if (ref) ref.removeEventListener("scroll", checkScroll);
    };
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -scrollRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: scrollRef.current.clientWidth,
      behavior: "smooth",
    });
  };
  const { t } = useTranslation();

  return (
    <div>
      <div className="wrapper-catalog">
        <div className="container" ref={scrollRef}>
          <div className="catalogs">
            <div className="komplekt-catalog">
              <Link to="/category/komplekt">
                <img src="./Images/komplekt-gold.jpg" alt="" />
                <h3>{t("catalog.complete-set")}</h3>
              </Link>
            </div>
            <div className="ring-catalog">
              <Link to="/category/uzuk">
                <img src="./Images/ring-catalog.avif" alt="" />
                <h3>{t("catalog.ring")}</h3>
              </Link>
            </div>
            <div className="earrings-catalog">
              <Link to="/category/sirqa">
                <img src="./Images/earrings-gold.webp" alt="" />
                <h3>{t("catalog.earring")}</h3>
              </Link>
            </div>
            <div className="klon-catalog">
              <Link to="/category/klon">
                <img src="./Images/klon-gold.jpg" alt="" />
                <h3>{t("catalog.clone")}</h3>
              </Link>
            </div>
            <div className="necklace-catalog">
              <Link to="/category/boyunbagi">
                <img src="./Images/necklace-catalog.avif" alt="" />
                <h3>{t("catalog.necklace")}</h3>
              </Link>
            </div>
            <div className="bracelet-catalog">
              <Link to="/category/qolbaq">
                <img src="./Images/bracelet-gold.webp" alt="" />
                <h3>{t("catalog.bracelet")}</h3>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Catalog;
