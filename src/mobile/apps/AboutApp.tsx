import AppFrame from "#mobile/AppFrame";
import { aboutSpecs } from "#constants/index";
import { useTranslation } from "#i18n/index";
import useMobileStore from "#mobile/store";

/** The desktop's "About This Mac", reading as an iOS Settings ▸ About pane. */
const AboutApp = () => {
  const openApp = useMobileStore((state) => state.openApp);
  const { t } = useTranslation();

  return (
    <AppFrame title={t("about.title")}>
      <div className="about-hero">
        <img src="/macbook.png" alt="" />
        <h2>MacBook Pro</h2>
        <p>{t("about.subtitle")}</p>
      </div>

      <ul className="spec-list">
        {aboutSpecs.map(({ label, value }) => (
          <li key={label}>
            <span className="label">{label}</span>
            <span className="value">{value}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="wide-button"
        onClick={() => openApp("resume")}
      >
        {t("about.moreInfo")}
      </button>
    </AppFrame>
  );
};

export default AboutApp;
