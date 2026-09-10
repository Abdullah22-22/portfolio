import { useLanguage } from "../context/LanguageContext";
import contactData from "../data/contact.json";
import { Icons } from "@/assets/icons";

function Contact() {
  const { lang, t } = useLanguage();

  const contact = contactData[lang] || contactData.en;

  return (
    <section className="contact-page">
      <div className="page-header">
        <span className="line"></span>
        <h1>{t("contact.title")}</h1>
      </div>

      <p className="contact-subtitle">
        {contact.subtitlePrefix} <span>{contact.subtitleHighlight}</span>{" "}
        {contact.subtitleSuffix}
      </p>

      <p className="contact-text">{contact.text}</p>

      <div className="contact-boxes">
        {contact.items.map((item) => {
          const Icon = Icons[item.icon];

          const body = (
            <>
              <div className="icon">{Icon ? <Icon aria-hidden="true" /> : null}</div>
              <h4>{item.title}</h4>
              <p>{item.value}</p>
            </>
          );

          // Only the rows that lead somewhere become links.
          return item.href ? (
            <a
              className="contact-item"
              key={item.id}
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
            >
              {body}
            </a>
          ) : (
            <div className="contact-item" key={item.id}>
              {body}
            </div>
          );
        })}
      </div>

      <p className="contact-note">{contact.note}</p>

      <h2 className="contact-footer">{contact.footer}</h2>
    </section>
  );
}

export default Contact;
