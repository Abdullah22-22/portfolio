import { useLanguage } from "../context/LanguageContext";
import projectsData from "../data/projects.json";
import profile from "../data/profile";
import { Icons } from "@/assets/icons";

function Portfolio() {
  const { lang, t } = useLanguage();

  const projects = projectsData[lang] || projectsData.en;

  return (
    <section className="portfolio-page">
      <div className="page-header">
        <span className="line"></span>
        <h1>{t("portfolio.title")}</h1>
      </div>

      <div className="portfolio-grid">
        {projects.map((item) => (
          <article key={item.id} className="portfolio-card">
            {item.image ? (
              <img src={item.image} alt={item.title} loading="lazy" />
            ) : (
              <div className="portfolio-placeholder" aria-hidden="true">
                {item.initials}
              </div>
            )}

            <div className="overlay">
              <h3>{item.title}</h3>
              <p className="type">{item.type}</p>
              <p className="desc">{item.desc}</p>

              {item.private ? (
                <p className="private-note">{t("portfolio.private")}</p>
              ) : (
                <div className="actions">
                  {item.live && (
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t("portfolio.live")} — ${item.title}`}
                    >
                      <Icons.live aria-hidden="true" />
                    </a>
                  )}

                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t("portfolio.code")} — ${item.title}`}
                    >
                      <Icons.github aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="portfolio-more">
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
          <Icons.github aria-hidden="true" />
          {t("portfolio.all")}
        </a>
      </div>
    </section>
  );
}

export default Portfolio;
