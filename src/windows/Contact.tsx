import WindowWrapper from "#hoc/WindowWrapper";
import { contactEmail, socials } from "#constants/index";
import { WindowControls } from "#components";
import { useTranslation } from "#i18n/index";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>{t("contact.title")}</h2>
      </div>

      {/* The window shell is transparent so its chrome can be glass; the
          content area is what supplies the opaque surface */}
      <div className="p-5 space-y-5 bg-white dark:bg-neutral-900">
        <img
          src="/images/avatar.webp"
          alt="Sebastien"
          width={80}
          height={80}
          className="size-20 rounded-full object-cover"
        />

        <h3>{t("contact.heading")}</h3>
        <p>{t("contact.description")}</p>
        <p>{contactEmail}</p>

        <ul>
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={text}
              >
                <img src={icon} alt={text} className="size-5" />
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
