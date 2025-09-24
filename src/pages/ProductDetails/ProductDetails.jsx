import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import data from "../../data/db.json";
import "./ProductDetails.css";

function ProductDetails() {
  const { t } = useTranslation();

  const { id } = useParams();
  const product = data.products.find((p) => String(p.id) === id);

  if (!product) {
    return <h2>{t("productDetailsPage.error")}</h2>;
  }

  return (
    <div className="product-details-container">
      <div className="product-details-card">
        <div className="details-image-wrapper">
          <button className="like-btn">♡</button>
          <img
            src={product.image}
            alt={product.name}
            className="details-image"
          />
        </div>

        <div className="details-info">
          <div className="details-text">
            <h2>{product.name}</h2>
            <p className="details-price">{product.price} AZN</p>
            <p className="details-desc">{product.description}</p>
          </div>

          <button className="btn-buy">{t("productDetailsPage.button")}</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
