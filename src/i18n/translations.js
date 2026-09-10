import translationsHome from "./translationsHome";
import translationsAbout from "./translationsAbout";
import translationsResume from "./translationsResume";
import translationsPortfolio from "./translationsPortfolio";
import translationsContact from "./translationsContact";
import translationsSidebar from "./translationsSidebar";

const translations = {
  en: {
    ...translationsHome.en,
    ...translationsAbout.en,
    ...translationsResume.en,
    ...translationsPortfolio.en,
    ...translationsContact.en,
    ...translationsSidebar.en
  },
  fi: {
    ...translationsHome.fi,
    ...translationsAbout.fi,
    ...translationsResume.fi,
    ...translationsPortfolio.fi,
    ...translationsContact.fi,
    ...translationsSidebar.fi
  }
};

export default translations;