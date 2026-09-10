import { useLanguage } from "../context/LanguageContext";
import resumeData from "../data/resume.json";

function Resume() {
  const { t, lang } = useLanguage();

  const data = resumeData[lang] || resumeData.en;

  const sections = [
    { id: "education", label: t("resume.education"), items: data.education },
    { id: "experience", label: t("resume.experience"), items: data.experience },
  ];

  return (
    <section className="resume-page">
      <div className="page-header">
        <span className="line"></span>
        <h1>{t("resume.title")}</h1>
      </div>

      <div className="resume-content">
        <div className="resume-left-line" aria-hidden="true">
          <span className="resume-line-dot top"></span>
          <span className="resume-line-dot middle"></span>
        </div>

        <div className="resume-right-content">
          {sections.map((section) => (
            <div className="resume-section" key={section.id}>
              <div className="resume-pill">{section.label}</div>

              <div className="resume-grid">
                {section.items.map((item) => (
                  <div className="resume-item" key={item.title}>
                    <span className="resume-year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <span className="resume-org">{item.org}</span>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resume;
