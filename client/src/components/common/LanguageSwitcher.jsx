import React, { useState } from "react";

const LanguageSwitcher = () => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    const newLang = language === "en" ? "hi" : "en";
    setLanguage(newLang);
    localStorage.setItem("language", newLang);
    alert(`Language changed to ${newLang === "en" ? "English" : "हिंदी"}`);
  };

  return (
    <button className="language-switcher" onClick={toggleLanguage}>
      <i className="fas fa-language"></i>
      {language === "en" ? "हिंदी" : "English"}
    </button>
  );
};

export default LanguageSwitcher;
