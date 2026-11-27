import { useRef, type ChangeEvent } from "react";
import {
  Globe,
  ImagePlus,
  Moon,
  RotateCcw,
  Sun,
  SunMoon,
} from "lucide-react";
import clsx from "clsx";

import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControls } from "#components";
import { accents, iconStyles, wallpapers } from "#constants/index";
import { SUPPORTED_LANGUAGES, useTranslation } from "#i18n/index";
import type { TranslationKey } from "#i18n/types";
import useSystemStore from "#store/system";
import type { Appearance, Wallpaper } from "#types";
import { wallpaperBackground } from "#utils/wallpaperSource";

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // localStorage-friendly cap

const APPEARANCE_OPTIONS: {
  id: Appearance;
  labelKey: TranslationKey;
  Icon: typeof Sun;
}[] = [
  { id: "light", labelKey: "common.light", Icon: Sun },
  { id: "dark", labelKey: "common.dark", Icon: Moon },
  { id: "auto", labelKey: "common.auto", Icon: SunMoon },
];

const Settings = () => {
  const {
    wallpaper,
    appearance,
    theme,
    accent,
    iconStyle,
    transparency,
    reducedTransparency,
    glassTint,
    setAccent,
    setIconStyle,
    setTransparency,
    setGlassTint,
    setWallpaper,
    setCustomWallpaper,
    resetWallpaper,
    setAppearance,
  } = useSystemStore();
  const { language, setLanguage, t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      alert(t("settings.uploadAlert"));
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setCustomWallpaper(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  /* The phone-sized copy is still far more than a thumbnail needs, and a
     fraction of the 2880px one. A dynamic wallpaper shows the picture for the
     appearance in force, as the real picker does. */
  const thumbStyle = (wp: Wallpaper) => ({
    backgroundImage: wallpaperBackground(wp, { mobile: true, theme }),
  });

  return (
    <>
      <div id="window-header">
        <WindowControls target="settings" />
        <h2>{t("settings.title")}</h2>
      </div>

      <div className="settings-content">
        <div className="section-title">
          <h3>{t("settings.language")}</h3>
        </div>
        <p className="hint">{t("settings.languageHint")}</p>

        <div className="appearance">
          {SUPPORTED_LANGUAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={clsx(language === item.id && "selected")}
              onClick={() => setLanguage(item.id)}
              aria-pressed={language === item.id}
            >
              <Globe size={16} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="section-title">
          <h3>{t("settings.appearance")}</h3>
        </div>
        <p className="hint">
          {t("settings.appearanceHint")}
          {appearance === "auto" &&
            t("settings.appearanceAutoSuffix", {
              theme: theme === "dark" ? t("common.dark") : t("common.light"),
            })}
        </p>

        <div className="appearance">
          {APPEARANCE_OPTIONS.map(({ id, labelKey, Icon }) => (
            <button
              key={id}
              type="button"
              className={clsx(appearance === id && "selected")}
              onClick={() => setAppearance(id)}
            >
              <Icon size={16} />
              {t(labelKey)}
            </button>
          ))}
        </div>

        <div className="section-title">
          <h3>{t("settings.liquidGlass")}</h3>
        </div>
        <p className="hint">
          {reducedTransparency
            ? t("settings.liquidGlassReducedHint")
            : t("settings.liquidGlassHint")}
        </p>

        {/*
          macOS 27's slider: a clear swatch at one end, a tinted one at the
          other, and a notch at each of Apple's three stops — which the
          datalist is, so Chromium draws the ticks and the thumb snaps to them.
          Disabled rather than hidden under Reduce Transparency, so the visitor
          can see why moving it would do nothing.
        */}
        <div className="glass-slider">
          <span className="swatch clear" aria-hidden="true" />
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            list="glass-stops"
            value={glassTint}
            disabled={reducedTransparency}
            onChange={(e) => setGlassTint(Number(e.target.value))}
            aria-label={t("settings.liquidGlass")}
            aria-valuetext={
              glassTint === 0
                ? t("settings.liquidGlassUltraclear")
                : glassTint === 50
                  ? t("common.default")
                  : glassTint === 100
                    ? t("settings.liquidGlassFullyTinted")
                    : t("settings.liquidGlassPercent", { value: glassTint })
            }
          />
          <datalist id="glass-stops">
            <option value={0} />
            <option value={50} />
            <option value={100} />
          </datalist>
          <span className="swatch tinted" aria-hidden="true" />
        </div>

        <div className="section-title">
          <h3>{t("settings.accentColor")}</h3>
        </div>
        <p className="hint">{t("settings.accentHint")}</p>

        <ul className="accent-swatches">
          {accents.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                className={clsx(accent.id === option.id && "selected")}
                style={{ backgroundColor: option.value }}
                onClick={() => setAccent(option)}
                aria-label={option.name}
                aria-pressed={accent.id === option.id}
              />
            </li>
          ))}
        </ul>

        <div className="section-title">
          <h3>{t("settings.iconStyle")}</h3>
        </div>
        <p className="hint">{t("settings.iconStyleHint")}</p>

        <div className="appearance">
          {iconStyles.map((option) => (
            <button
              key={option.id}
              type="button"
              className={clsx(iconStyle === option.id && "selected")}
              onClick={() => setIconStyle(option.id)}
              aria-pressed={iconStyle === option.id}
            >
              {t(`iconStyle.${option.id}` as TranslationKey)}
            </button>
          ))}
        </div>

        <div className="section-title">
          <h3>{t("settings.transparency")}</h3>
        </div>
        <p className="hint">{t("settings.transparencyHint")}</p>

        <div className="appearance">
          {/*
            Two options, not three. "Auto" follows the system's own Reduce
            Transparency setting, and there is no third that forces the glass
            back on — an accessibility preference is not one an app overrides
            upward, so someone whose OS asks for less gets less either way.
          */}
          <button
            type="button"
            className={clsx(transparency === "auto" && "selected")}
            onClick={() => setTransparency("auto")}
            aria-pressed={transparency === "auto"}
          >
            {t("settings.transparencyAuto")}
          </button>
          <button
            type="button"
            className={clsx(transparency === "reduced" && "selected")}
            onClick={() => setTransparency("reduced")}
            aria-pressed={transparency === "reduced"}
          >
            {t("settings.transparencyReduced")}
          </button>
        </div>

        {/* Says so plainly when Auto has resolved to reduced, or the pair above
            reads as "Auto" while the glass is visibly gone */}
        {transparency === "auto" && reducedTransparency && (
          <p className="hint">{t("settings.liquidGlassReducedHint")}</p>
        )}

        <div className="section-title">
          <h3>{t("settings.wallpaper")}</h3>
          <button type="button" onClick={resetWallpaper}>
            <RotateCcw size={12} />
            {t("common.reset")}
          </button>
        </div>
        <p className="hint">{t("settings.wallpaperHint")}</p>

        <ul className="wallpaper-grid">
          {wallpapers.map((wp) => (
            <li key={wp.id}>
              <button
                type="button"
                className={clsx(
                  "wallpaper-thumb",
                  wallpaper.id === wp.id && "selected"
                )}
                style={thumbStyle(wp)}
                onClick={() => setWallpaper(wp)}
                aria-label={wp.name}
              />
              <p>{wp.name}</p>
            </li>
          ))}

          <li>
            <button
              type="button"
              className={clsx(
                "wallpaper-thumb add",
                wallpaper.id === "custom" && "selected"
              )}
              style={
                wallpaper.id === "custom"
                  ? { backgroundImage: `url(${wallpaper.value})` }
                  : undefined
              }
              onClick={() => fileInputRef.current?.click()}
              aria-label={t("settings.uploadPhoto")}
            >
              {wallpaper.id !== "custom" && <ImagePlus size={20} />}
            </button>
            <p>
              {wallpaper.id === "custom"
                ? t("common.custom")
                : t("settings.uploadPhoto")}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
          </li>
        </ul>
      </div>
    </>
  );
};

const SettingsWindow = WindowWrapper(Settings, "settings");

export default SettingsWindow;
