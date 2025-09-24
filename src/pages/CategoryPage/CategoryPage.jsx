import React from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import data from "../../data/db.json";

import "./CategoryPage.css";

function CategoryPage() {
  const { t } = useTranslation();
  const { categoryId } = useParams();

  return (
    <div className="category-page-container">
      <h1 className="category-page-title">{t("categoryPage.title")}</h1>
      <div className="category-cards-container">
        {data.categories.map((category) => (
          <div className="category-card" key={category.id}>
            <Link to={`/category/${category.name}`}>
              <div className="category-name">
                {t(`categoryPage.categories.${category.name}`)}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
