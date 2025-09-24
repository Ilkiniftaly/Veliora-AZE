import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import az from "../../locales/az.json";
import en from "../../locales/en.json";
import ru from "../../locales/ru.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "az",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      az: { translation: az },
      en: { translation: en },
      ru: { translation: ru },
    },
  });

export default i18n;
