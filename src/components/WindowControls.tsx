import { useEffect, useRef, useState } from "react";

import { useTranslation } from "#i18n/index";
import type { TranslationKey } from "#i18n/types";
import useWindowStore from "#store/window";
import type { WindowKey, WindowTile } from "#types";

/** How long the pointer has to rest on the green button before tiling appears. */
const HOVER_DELAY = 350;

const TILE_OPTIONS: { tile: WindowTile; labelKey: TranslationKey }[] = [
  { tile: "fill", labelKey: "window.tile.fill" },
  { tile: "left", labelKey: "window.tile.left" },
  { tile: "right", labelKey: "window.tile.right" },
];

const WindowControls = ({ target }: { target: WindowKey }) => {
  const { closeWindow, minimizeWindow, toggleZoom, tileWindow } =
    useWindowStore();
  const { t } = useTranslation();
  const [tilingOpen, setTilingOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  useEffect(() => cancelTimer, []);

  return (
    /*
     * Buttons rather than divs: these are a window's primary controls, and as
     * divs they were unreachable by keyboard and unnamed to screen readers.
     * The ×/−/+ glyphs are drawn in CSS and only appear on hover, as in macOS.
     */
    <div
      id="window-controls"
      onMouseLeave={() => {
        cancelTimer();
        setTilingOpen(false);
      }}
    >
      <button
        type="button"
        className="close"
        aria-label={t("window.close")}
        onClick={() => closeWindow(target)}
      />
      <button
        type="button"
        className="minimize"
        aria-label={t("window.minimize")}
        onClick={() => minimizeWindow(target)}
      />

      {/* Resting on the green button reveals the tiling options, the way
          macOS surfaces Fill and the halves without a click */}
      <div
        className="zoom"
        onMouseEnter={() => {
          cancelTimer();
          timer.current = setTimeout(() => setTilingOpen(true), HOVER_DELAY);
        }}
      >
        <button
          type="button"
          className="maximize"
          aria-label={t("window.zoom")}
          aria-haspopup="menu"
          aria-expanded={tilingOpen}
          onClick={() => {
            cancelTimer();
            setTilingOpen(false);
            toggleZoom(target);
          }}
        />

        {tilingOpen && (
          <ul className="tile-menu" role="menu">
            {TILE_OPTIONS.map(({ tile, labelKey }) => (
              <li key={tile} role="menuitem">
                <button
                  type="button"
                  className={`preview preview-${tile}`}
                  onClick={() => {
                    setTilingOpen(false);
                    tileWindow(target, tile);
                  }}
                >
                  {t(labelKey)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
export default WindowControls;
