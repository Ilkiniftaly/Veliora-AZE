import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import "./ContactPage.css";

function ContactPage() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    contactMethod: "phone",
    phoneNumber: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setErrors({
      ...errors,
      [name]: "",
    });

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateName = (name) => {
    const namePattern = /^[a-zA-Z\s]+$/;
    return namePattern.test(name);
  };

  const validatePhoneNumber = (phone) => {
    const phonePattern = /^[+]?[0-9]{10,15}$/;
    return phonePattern.test(phone);
  };

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let validationErrors = {};
    let formIsValid = true;

    if (formData.name.trim() === "") {
      validationErrors.name = t("contactPage.error-name-message");
      formIsValid = false;
    } else if (!validateName(formData.name)) {
      validationErrors.name = t("contactPage.error-name-message-two");
      formIsValid = false;
    }

    if (
      formData.contactMethod === "phone" &&
      formData.phoneNumber.trim() === ""
    ) {
      validationErrors.phoneNumber = t("contactPage.error-phone-message");
      formIsValid = false;
    } else if (!validatePhoneNumber(formData.phoneNumber)) {
      validationErrors.phoneNumber = t("contactPage.error-phone-message-two");
      formIsValid = false;
    }

    if (formData.contactMethod === "email" && formData.email.trim() === "") {
      validationErrors.email = t("contactPage.error-email-message");
      formIsValid = false;
    } else if (!validateEmail(formData.email)) {
      validationErrors.email = t("contactPage.error-email-message-two");
      formIsValid = false;
    }

    if (formData.message.trim() === "") {
      validationErrors.message = t("contactPage.error-textera-message");
      formIsValid = false;
    } else if (formData.message.length > 150) {
      validationErrors.message = t("contactPage.error-textera-message-two");
      formIsValid = false;
    }

    setErrors(validationErrors);

    if (formIsValid) {
      console.log("Form data submitted: ", formData);
    }
  };

  return (
    <div className="contact-page-container">
      <h1 className="contact-title">{t("contactPage.title")}</h1>

      <div className="contact-info-form">
        <div className="contact-info">
          <h2 className="contact-subtitle">{t("contactPage.subtitle")}</h2>
          <p className="contact-description">{t("contactPage.description")}</p>

          <div className="contact-details">
            <div>
              <h3>{t("contactPage.phone")}:</h3>
              <p>+994 99 880 04 28</p>
            </div>
            <div>
              <h3>Email:</h3>
              <p>
                <a href="mailto:contact@veliora.com">contact@veliora.com</a>
              </p>
            </div>
            <div>
              <h3>{t("contactPage.address")}:</h3>
              <p>{t("contactPage.address-description")}</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2 className="form-title">{t("contactPage.form-title")}</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">{t("contactPage.form-name")}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("contactPage.form-name-placeholder")}
                required
              />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div className="form-group contact-method">
              <label>{t("contactPage.form-contact-method")}:</label>
              <div className="contact-options">
                <div>
                  <input
                    type="radio"
                    id="phoneOption"
                    name="contactMethod"
                    value="phone"
                    checked={formData.contactMethod === "phone"}
                    onChange={handleChange}
                  />
                  <label htmlFor="phoneOption">Telefon</label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="emailOption"
                    name="contactMethod"
                    value="email"
                    checked={formData.contactMethod === "email"}
                    onChange={handleChange}
                  />
                  <label htmlFor="emailOption">Email</label>
                </div>
              </div>
            </div>

            {formData.contactMethod === "phone" && (
              <div className="form-group">
                <label htmlFor="phoneNumber">
                  {t("contactPage.form-phone")}
                </label>
                <input
                  type="text"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder={t("contactPage.form-phone-placeholder")}
                  required
                />
                {errors.phoneNumber && (
                  <p className="error">{errors.phoneNumber}</p>
                )}
              </div>
            )}

            {formData.contactMethod === "email" && (
              <div className="form-group">
                <label htmlFor="email">{t("contactPage.form-email")}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("contactPage.form-email-placeholder")}
                  required
                />
                {errors.email && <p className="error">{errors.email}</p>}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="message">{t("contactPage.form-message")}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t("contactPage.form-message-placeholder")}
                maxLength="150"
                required
              ></textarea>
              {errors.message && <p className="error">{errors.message}</p>}
            </div>

            <button type="submit" className="submit-button">
              {t("contactPage.form-send-button")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
