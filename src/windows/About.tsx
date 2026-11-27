import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControls } from "#components";
import { aboutSpecs } from "#constants/index";
import { useTranslation } from "#i18n/index";
import type { TranslationKey } from "#i18n/types";
import useWindowStore from "#store/window";

const SPEC_KEYS: Record<string, TranslationKey> = {
  Chip: "about.spec.chip",
  Memory: "about.spec.memory",
  "Startup Disk": "about.spec.startupDisk",
  Graphics: "about.spec.graphics",
  Styling: "about.spec.styling",
  "Serial Number": "about.spec.serial",
  macOS: "about.spec.macos",
};

const About = () => {
  const { openWindow } = useWindowStore();
  const { t } = useTranslation();

  return (
    <>
      <div id="window-header">
        <WindowControls target="about" />
        <h2>{t("about.title")}</h2>
      </div>

      <div className="about-content">
        <img src="/macbook.png" alt="MacBook" />

        <h3>MacBook Pro</h3>
        <p className="subtitle">{t("about.subtitle")}</p>

        <ul>
          {aboutSpecs.map(({ label, value }) => (
            <li key={label}>
              <span>{SPEC_KEYS[label] ? t(SPEC_KEYS[label]) : label}</span>
              <span>{value}</span>
            </li>
          ))}
        </ul>

        <button type="button" onClick={() => openWindow("resume")}>
          {t("about.moreInfo")}
        </button>
      </div>
    </>
  );
};

const AboutWindow = WindowWrapper(About, "about");

export default AboutWindow;
