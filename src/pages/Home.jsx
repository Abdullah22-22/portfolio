import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import ThemeToggle from "../components/theme/ThemeToggle";
import LanguageToggle from "../components/language/LanguageToggle";
import myPic from "../assets/image/image0.jpeg";

function Home() {
  const { t } = useLanguage();

  return (
    <section className="home">
      <div className="home-left">
        <p className="home-hello">{t("home.hello")}</p>

        <h1 className="home-title">
          {t("home.im")} <span>{t("home.name")}</span>
        </h1>

        <p className="home-role">{t("home.role")}</p>
        <span className="home-place">{t("home.place")}</span>

        <p className="home-text">{t("home.text")}</p>

        <div className="home-buttons">
          <Link to="/about" className="home-about-btn">
            {t("home.more")}
          </Link>

          <Link to="/portfolio" className="home-project-btn">
            {t("home.projects")}
          </Link>
        </div>

        <div className="home-switches">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>

      <div className="home-right">
        <div className="home-image">
          <img src={myPic} alt="Abdullah Al-Tameemi" />
        </div>
      </div>
    </section>
  );
}

export default Home;
