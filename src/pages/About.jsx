import { useLanguage } from "../context/LanguageContext";
import { Icons } from "@/assets/icons";
import skillsData from "../data/skills.json";
import strengthsData from "../data/strengths.json";
import profile from "../data/profile";

const services = [
  { id: "service1", Icon: Icons.backend },
  { id: "service2", Icon: Icons.fullstack },
  { id: "service3", Icon: Icons.mobile },
];

// The numbers come from my GitHub profile, the labels from the translations.
const facts = [
  { key: "about.fact1", value: "2024" },
  { key: "about.fact2", value: profile.repoCount },
  { key: "about.fact3", value: "6" },
  { key: "about.fact4", value: "3" },
  { key: "about.fact5", value: "3" },
  { key: "about.fact6", value: "1" },
];

function About() {
  const { t, lang } = useLanguage();

  const skills = skillsData[lang] || skillsData.en;
  const strengths = strengthsData[lang] || strengthsData.en;

  return (
    <section className="about-page">
      <div className="page-header">
        <span className="line"></span>
        <h1>{t("about.title")}</h1>
      </div>

      <div className="about-intro">
        <h2>
          {t("about.introPrefix")} <span>{t("about.name")}</span>, {t("about.role")}
        </h2>

        <p>{t("about.introText1")}</p>
        <p>{t("about.introText2")}</p>
      </div>

      <div className="about-content">
        <div className="about-left-block">
          <div className="about-pill">{t("about.whatIDo")}</div>

          {services.map(({ id, Icon }) => (
            <div className="service-item" key={id}>
              <div className="service-icon">
                <Icon aria-hidden="true" />
              </div>
              <div className="service-text">
                <h3>{t(`about.${id}.title`)}</h3>
                <p>{t(`about.${id}.text`)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-right-block">
          <div className="about-pill">{t("about.funFacts")}</div>

          <div className="facts-grid">
            {facts.map(({ key, value }) => (
              <div className="fact-circle" key={key}>
                <h3>{value}</h3>
                <p>{t(key)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="skills-block">
        <div className="about-pill">{t("about.techStack")}</div>

        <div className="skills-groups">
          {skills.map((group) => (
            <div className="skills-group" key={group.id}>
              <h3>{group.title}</h3>
              <ul className="skills-tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="about-pill">{t("about.strengths")}</div>

        <dl className="strengths-list">
          {strengths.map((row) => (
            <div key={row.area}>
              <dt>{row.area}</dt>
              <dd>{row.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
