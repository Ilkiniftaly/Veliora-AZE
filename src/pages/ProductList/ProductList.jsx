import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import data from "../../data/db.json";
import "./ProductList.css";

function ProductList() {
  const { t } = useTranslation();
  const { categoryId } = useParams();

  const category = data.categories.find(
    (c) => c.name.toLowerCase() === categoryId.toLowerCase()
  );

  const filteredProducts = category
    ? data.products.filter((p) => p.categoryId === category.id)
    : [];

  return (
    <div className="product-list-wrapper">
      <h2>{category ? category.name.toUpperCase() : "Məhsullar"}</h2>

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="product-card-link"
            >
              <div className="product-card">
                <button className="like-btn">ㅤ♡ㅤ</button>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <span className="price">{product.price} AZN</span>
                <button className="btn-buy">
                  {t("productListPage.button")}
                </button>
              </div>
            </Link>
          ))
        ) : (
          <p>{t("productListPage.paragraf")}</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
