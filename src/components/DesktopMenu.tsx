import { useCallback, useEffect, useState } from "react";

import useSystemStore from "#store/system";
import useWindowStore from "#store/window";
import useLocationStore from "#store/location";
import { locations, NON_DESKTOP_SELECTOR } from "#constants/index";
import ContextMenu, { type ContextMenuItem } from "#components/ContextMenu";
import { useTranslation } from "#i18n/index";

interface MenuState {
  x: number;
  y: number;
}

const DesktopMenu = () => {
  const [menu, setMenu] = useState<MenuState | null>(null);
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const { theme, toggleTheme } = useSystemStore();
  const { t } = useTranslation();

  const close = useCallback(() => setMenu(null), []);

  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Only hijack right-clicks on the desktop itself, not windows/chrome
      if (target.closest(NON_DESKTOP_SELECTOR)) return;

      e.preventDefault();
      setMenu({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("contextmenu", onContextMenu);
    return () => window.removeEventListener("contextmenu", onContextMenu);
  }, []);

  if (!menu) return null;

  const items: ContextMenuItem[] = [
    {
      id: "finder",
      label: t("desktopMenu.newFinder"),
      onSelect: () => {
        setActiveLocation(locations.work);
        openWindow("finder");
      },
    },
    {
      id: "terminal",
      label: t("desktopMenu.openTerminal"),
      onSelect: () => openWindow("terminal"),
    },
    { id: "d1", divider: true },
    {
      id: "wallpaper",
      label: t("desktopMenu.changeWallpaper"),
      onSelect: () => openWindow("settings"),
    },
    {
      id: "theme",
      label:
        theme === "dark"
          ? t("desktopMenu.enterLightMode")
          : t("desktopMenu.enterDarkMode"),
      onSelect: toggleTheme,
    },
    { id: "d2", divider: true },
    {
      id: "about",
      label: t("desktopMenu.aboutThisMac"),
      onSelect: () => openWindow("about"),
    },
  ];

  return <ContextMenu x={menu.x} y={menu.y} items={items} onClose={close} />;
};

export default DesktopMenu;
