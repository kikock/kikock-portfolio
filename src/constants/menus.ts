import type { Language, WindowKey } from "#types";
import { translate } from "#i18n/index";

/** Things a menu item can actually do. Anything else is shown disabled. */
export type MenuAction =
  | "close"
  | "minimize"
  | "zoom"
  | "about"
  | "settings"
  | "restart"
  | "newFinder"
  | "openTerminal"
  | "openResume"
  | "openContact"
  | "openPhotos"
  | "openSafari"
  | "browserBack"
  | "browserForward"
  | "browserReload"
  | "browserStartPage"
  | "spotlight"
  | "missionControl"
  | "toggleTheme"
  | "downloadResume";

export interface MenuItemDef {
  id: string;
  label?: string;
  shortcut?: string;
  action?: MenuAction;
  divider?: boolean;
  /**
   * macOS greys out what doesn't apply rather than hiding it, and an item with
   * no action would otherwise look clickable and do nothing.
   */
  disabled?: boolean;
}

export interface MenuDef {
  title: string;
  items: MenuItemDef[];
}

export interface AppMenuDef {
  /** Shown in bold immediately right of the Apple menu. */
  name: string;
  menus: MenuDef[];
}

const divider = (id: string): MenuItemDef => ({ id, divider: true });

/** Standard Edit menu. All of it is inert here, so all of it is greyed. */
const editMenu = (): MenuDef => ({
  title: "Edit",
  items: [
    { id: "undo", label: "Undo", shortcut: "⌘Z", disabled: true },
    { id: "redo", label: "Redo", shortcut: "⇧⌘Z", disabled: true },
    divider("d1"),
    { id: "cut", label: "Cut", shortcut: "⌘X", disabled: true },
    { id: "copy", label: "Copy", shortcut: "⌘C", disabled: true },
    { id: "paste", label: "Paste", shortcut: "⌘V", disabled: true },
    { id: "select-all", label: "Select All", shortcut: "⌘A", disabled: true },
  ],
});

const windowMenu = (): MenuDef => ({
  title: "Window",
  items: [
    { id: "minimize", label: "Minimize", shortcut: "⌘M", action: "minimize" },
    { id: "zoom", label: "Zoom", action: "zoom" },
    divider("d1"),
    { id: "mission", label: "Mission Control", shortcut: "F3", action: "missionControl" },
    { id: "bring-all", label: "Bring All to Front", disabled: true },
  ],
});

const helpMenu = (appName: string): MenuDef => ({
  title: "Help",
  items: [
    { id: "help", label: `${appName} Help`, shortcut: "⌘?", disabled: true },
    divider("d1"),
    { id: "contact", label: "Get in Touch…", action: "openContact" },
  ],
});

/** The app menu — the bold one carrying the app's own name. */
const appMenu = (appName: string, extra: MenuItemDef[] = []): MenuDef => ({
  title: appName,
  items: [
    { id: "about", label: "About This Mac", action: "about" },
    divider("d1"),
    { id: "settings", label: "Settings…", shortcut: "⌘,", action: "settings" },
    ...extra,
    divider("d2"),
    { id: "hide", label: `Hide ${appName}`, shortcut: "⌘H", action: "minimize" },
    { id: "quit", label: `Quit ${appName}`, shortcut: "⌘Q", action: "close" },
  ],
});

const fileMenu = (items: MenuItemDef[]): MenuDef => ({
  title: "File",
  items: [
    ...items,
    divider("d-close"),
    { id: "close", label: "Close Window", shortcut: "⌘W", action: "close" },
  ],
});

/**
 * What the menu bar shows for each window. macOS swaps the whole bar when you
 * focus a different app, which is the single loudest signal that this is a
 * desktop rather than a page.
 */
export const APP_MENUS: Record<WindowKey, AppMenuDef> = {
  finder: {
    name: "Portfolio",
    menus: [
      appMenu("Portfolio"),
      fileMenu([
        { id: "new", label: "New Finder Window", shortcut: "⌘N", action: "newFinder" },
        { id: "terminal", label: "Open Terminal", action: "openTerminal" },
      ]),
      editMenu(),
      {
        title: "View",
        items: [
          { id: "icons", label: "as Icons", shortcut: "⌘1", disabled: true },
          { id: "list", label: "as List", shortcut: "⌘2", disabled: true },
          divider("d1"),
          { id: "sidebar", label: "Hide Sidebar", shortcut: "⌥⌘S", disabled: true },
        ],
      },
      {
        title: "Go",
        items: [
          { id: "resume", label: "Resume", shortcut: "⇧⌘R", action: "openResume" },
          { id: "gallery", label: "Gallery", shortcut: "⇧⌘G", action: "openPhotos" },
          { id: "articles", label: "Safari", shortcut: "⇧⌘A", action: "openSafari" },
        ],
      },
      windowMenu(),
      helpMenu("Portfolio"),
    ],
  },

  safari: {
    name: "Safari",
    menus: [
      appMenu("Safari"),
      fileMenu([
        { id: "new-tab", label: "New Tab", shortcut: "⌘T", disabled: true },
      ]),
      editMenu(),
      {
        title: "View",
        items: [
          { id: "reload", label: "Reload Page", shortcut: "⌘R", action: "browserReload" },
          { id: "reader", label: "Show Reader", shortcut: "⇧⌘R", disabled: true },
        ],
      },
      /*
       * Menu-only on purpose. ⌘[, ⌘] and ⌘R are the real browser's back,
       * forward and reload, and binding them here would fight the tab this
       * whole desktop is running in.
       */
      {
        title: "History",
        items: [
          { id: "back", label: "Back", shortcut: "⌘[", action: "browserBack" },
          { id: "forward", label: "Forward", shortcut: "⌘]", action: "browserForward" },
          { id: "start-page", label: "Start Page", shortcut: "⇧⌘H", action: "browserStartPage" },
        ],
      },
      windowMenu(),
      helpMenu("Safari"),
    ],
  },

  photos: {
    name: "Gallery",
    menus: [
      appMenu("Gallery"),
      fileMenu([
        { id: "import", label: "Import…", shortcut: "⇧⌘I", disabled: true },
      ]),
      editMenu(),
      {
        title: "View",
        items: [
          { id: "zoom-in", label: "Zoom In", shortcut: "⌘+", disabled: true },
          { id: "zoom-out", label: "Zoom Out", shortcut: "⌘-", disabled: true },
        ],
      },
      windowMenu(),
      helpMenu("Gallery"),
    ],
  },

  terminal: {
    name: "Terminal",
    menus: [
      appMenu("Terminal"),
      fileMenu([
        { id: "new-window", label: "New Window", shortcut: "⌘N", action: "openTerminal" },
      ]),
      editMenu(),
      {
        title: "Shell",
        items: [
          { id: "clear", label: "Clear Buffer", shortcut: "⌘K", disabled: true },
          { id: "help", label: "Type 'help' for commands", disabled: true },
        ],
      },
      windowMenu(),
      helpMenu("Terminal"),
    ],
  },

  contact: {
    name: "Contact",
    menus: [
      appMenu("Contact"),
      fileMenu([]),
      editMenu(),
      windowMenu(),
      helpMenu("Contact"),
    ],
  },

  resume: {
    name: "Preview",
    menus: [
      appMenu("Preview"),
      fileMenu([
        { id: "download", label: "Export as PDF…", shortcut: "⌘S", action: "downloadResume" },
      ]),
      editMenu(),
      windowMenu(),
      helpMenu("Preview"),
    ],
  },

  txtfile: {
    name: "TextEdit",
    menus: [
      appMenu("TextEdit"),
      fileMenu([]),
      editMenu(),
      windowMenu(),
      helpMenu("TextEdit"),
    ],
  },

  imgfile: {
    name: "Preview",
    menus: [
      appMenu("Preview"),
      fileMenu([]),
      editMenu(),
      windowMenu(),
      helpMenu("Preview"),
    ],
  },

  settings: {
    name: "System Settings",
    menus: [
      appMenu("System Settings"),
      fileMenu([]),
      editMenu(),
      {
        title: "View",
        items: [
          { id: "theme", label: "Toggle Appearance", action: "toggleTheme" },
        ],
      },
      windowMenu(),
      helpMenu("System Settings"),
    ],
  },

  about: {
    name: "Portfolio",
    menus: [
      appMenu("Portfolio"),
      fileMenu([]),
      editMenu(),
      windowMenu(),
      helpMenu("Portfolio"),
    ],
  },

  whiteboard: {
    name: "Whiteboard",
    menus: [
      appMenu("Whiteboard"),
      fileMenu([]),
      editMenu(),
      windowMenu(),
      helpMenu("Whiteboard"),
    ],
  },
};

/** Shown when nothing is open, exactly as macOS falls back to the Finder. */
export const DEFAULT_APP_MENU: AppMenuDef = {
  name: "Finder",
  menus: [
    {
      title: "Finder",
      items: [
        { id: "about", label: "About This Mac", action: "about" },
        divider("d1"),
        { id: "settings", label: "Settings…", shortcut: "⌘,", action: "settings" },
        divider("d2"),
        { id: "restart", label: "Restart…", action: "restart" },
      ],
    },
    {
      title: "File",
      items: [
        { id: "new", label: "New Finder Window", shortcut: "⌘N", action: "newFinder" },
        { id: "terminal", label: "Open Terminal", action: "openTerminal" },
      ],
    },
    {
      title: "Go",
      items: [
        { id: "resume", label: "Resume", shortcut: "⇧⌘R", action: "openResume" },
        { id: "gallery", label: "Gallery", shortcut: "⇧⌘G", action: "openPhotos" },
        { id: "articles", label: "Safari", shortcut: "⇧⌘A", action: "openSafari" },
      ],
    },
    helpMenu("Finder"),
  ],
};

/**
 * 按当前语言动态生成各窗口的顶部应用菜单栏。
 */
export const getAppMenus = (
  language: Language
): Record<WindowKey, AppMenuDef> => {
  const t = (key: Parameters<typeof translate>[1], params?: Parameters<typeof translate>[2]) =>
    translate(language, key, params);

  const lEdit = (): MenuDef => ({
    title: t("menu.edit"),
    items: [
      { id: "undo", label: t("menu.undo"), shortcut: "⌘Z", disabled: true },
      { id: "redo", label: t("menu.redo"), shortcut: "⇧⌘Z", disabled: true },
      divider("d1"),
      { id: "cut", label: t("menu.cut"), shortcut: "⌘X", disabled: true },
      { id: "copy", label: t("menu.copy"), shortcut: "⌘C", disabled: true },
      { id: "paste", label: t("menu.paste"), shortcut: "⌘V", disabled: true },
      { id: "select-all", label: t("menu.selectAll"), shortcut: "⌘A", disabled: true },
    ],
  });

  const lWindow = (): MenuDef => ({
    title: t("menu.window"),
    items: [
      { id: "minimize", label: t("menu.minimize"), shortcut: "⌘M", action: "minimize" },
      { id: "zoom", label: t("menu.zoom"), action: "zoom" },
      divider("d1"),
      { id: "mission", label: t("menu.missionControl"), shortcut: "F3", action: "missionControl" },
      { id: "bring-all", label: t("menu.bringAllToFront"), disabled: true },
    ],
  });

  const lHelp = (appName: string): MenuDef => ({
    title: t("menu.help"),
    items: [
      { id: "help", label: t("menu.appHelp", { app: appName }), shortcut: "⌘?", disabled: true },
      divider("d1"),
      { id: "contact", label: t("menu.getInTouch"), action: "openContact" },
    ],
  });

  const lApp = (appName: string): MenuDef => ({
    title: appName,
    items: [
      { id: "about", label: t("menu.aboutThisMac"), action: "about" },
      divider("d1"),
      { id: "settings", label: t("menu.settings"), shortcut: "⌘,", action: "settings" },
      divider("d2"),
      { id: "hide", label: t("menu.hideApp", { app: appName }), shortcut: "⌘H", action: "minimize" },
      { id: "quit", label: t("menu.quitApp", { app: appName }), shortcut: "⌘Q", action: "close" },
    ],
  });

  const lFile = (items: MenuItemDef[]): MenuDef => ({
    title: t("menu.file"),
    items: [
      ...items,
      divider("d-close"),
      { id: "close", label: t("menu.closeWindow"), shortcut: "⌘W", action: "close" },
    ],
  });

  const finderName = t("app.finder");
  const safariName = t("app.safari");
  const photosName = t("app.photos");
  const terminalName = t("app.terminal");
  const contactName = t("app.contact");
  const resumeName = t("app.resume");
  const settingsName = t("app.settings");
  const whiteboardName = t("app.whiteboard");

  return {
    finder: {
      name: finderName,
      menus: [
        lApp(finderName),
        lFile([
          { id: "new", label: t("menu.newFinderWindow"), shortcut: "⌘N", action: "newFinder" },
          { id: "terminal", label: t("menu.openTerminal"), action: "openTerminal" },
        ]),
        lEdit(),
        {
          title: t("menu.view"),
          items: [
            { id: "icons", label: t("menu.asIcons"), shortcut: "⌘1", disabled: true },
            { id: "list", label: t("menu.asList"), shortcut: "⌘2", disabled: true },
            divider("d1"),
            { id: "sidebar", label: t("menu.hideSidebar"), shortcut: "⌥⌘S", disabled: true },
          ],
        },
        {
          title: t("menu.go"),
          items: [
            { id: "resume", label: t("menu.resume"), shortcut: "⇧⌘R", action: "openResume" },
            { id: "gallery", label: t("menu.gallery"), shortcut: "⇧⌘G", action: "openPhotos" },
            { id: "articles", label: t("menu.safari"), shortcut: "⇧⌘A", action: "openSafari" },
          ],
        },
        lWindow(),
        lHelp(finderName),
      ],
    },
    safari: {
      name: safariName,
      menus: [
        lApp(safariName),
        lFile([]),
        lEdit(),
        {
          title: t("menu.view"),
          items: [{ id: "reload", label: t("menu.reloadPage"), shortcut: "⌘R", action: "browserReload" }],
        },
        {
          title: t("menu.go"),
          items: [
            { id: "back", label: t("menu.back"), shortcut: "⌘[", action: "browserBack" },
            { id: "forward", label: t("menu.forward"), shortcut: "⌘]", action: "browserForward" },
            { id: "start-page", label: t("menu.startPage"), shortcut: "⇧⌘H", action: "browserStartPage" },
          ],
        },
        lWindow(),
        lHelp(safariName),
      ],
    },
    photos: {
      name: photosName,
      menus: [lApp(photosName), lFile([]), lEdit(), lWindow(), lHelp(photosName)],
    },
    terminal: {
      name: terminalName,
      menus: [
        lApp(terminalName),
        lFile([{ id: "new-window", label: t("menu.openTerminal"), shortcut: "⌘N", action: "openTerminal" }]),
        lEdit(),
        lWindow(),
        lHelp(terminalName),
      ],
    },
    contact: {
      name: contactName,
      menus: [lApp(contactName), lFile([]), lEdit(), lWindow(), lHelp(contactName)],
    },
    resume: {
      name: resumeName,
      menus: [
        lApp(resumeName),
        lFile([{ id: "download", label: t("menu.downloadResume"), shortcut: "⌘S", action: "downloadResume" }]),
        lEdit(),
        lWindow(),
        lHelp(resumeName),
      ],
    },
    txtfile: {
      name: finderName,
      menus: [lApp(finderName), lFile([]), lEdit(), lWindow(), lHelp(finderName)],
    },
    imgfile: {
      name: photosName,
      menus: [lApp(photosName), lFile([]), lEdit(), lWindow(), lHelp(photosName)],
    },
    settings: {
      name: settingsName,
      menus: [
        lApp(settingsName),
        lFile([]),
        lEdit(),
        {
          title: t("menu.view"),
          items: [{ id: "theme", label: t("menu.toggleAppearance"), action: "toggleTheme" }],
        },
        lWindow(),
        lHelp(settingsName),
      ],
    },
    about: {
      name: finderName,
      menus: [lApp(finderName), lFile([]), lEdit(), lWindow(), lHelp(finderName)],
    },
    whiteboard: {
      name: whiteboardName,
      menus: [lApp(whiteboardName), lFile([]), lEdit(), lWindow(), lHelp(whiteboardName)],
    },
  };
};

/**
 * 按当前语言生成无聚焦窗口时的默认 Finder 菜单栏。
 */
export const getDefaultAppMenu = (language: Language): AppMenuDef => {
  const t = (key: Parameters<typeof translate>[1], params?: Parameters<typeof translate>[2]) =>
    translate(language, key, params);
  const finderName = t("app.finder");

  return {
    name: finderName,
    menus: [
      {
        title: finderName,
        items: [
          { id: "about", label: t("menu.aboutThisMac"), action: "about" },
          divider("d1"),
          { id: "settings", label: t("menu.settings"), shortcut: "⌘,", action: "settings" },
          divider("d2"),
          { id: "restart", label: t("navbar.restart"), action: "restart" },
        ],
      },
      {
        title: t("menu.file"),
        items: [
          { id: "new", label: t("menu.newFinderWindow"), shortcut: "⌘N", action: "newFinder" },
          { id: "terminal", label: t("menu.openTerminal"), action: "openTerminal" },
        ],
      },
      {
        title: t("menu.go"),
        items: [
          { id: "resume", label: t("menu.resume"), shortcut: "⇧⌘R", action: "openResume" },
          { id: "gallery", label: t("menu.gallery"), shortcut: "⇧⌘G", action: "openPhotos" },
          { id: "articles", label: t("menu.safari"), shortcut: "⇧⌘A", action: "openSafari" },
        ],
      },
      {
        title: t("menu.help"),
        items: [
          { id: "help", label: t("menu.appHelp", { app: finderName }), shortcut: "⌘?", disabled: true },
          divider("d1"),
          { id: "contact", label: t("menu.getInTouch"), action: "openContact" },
        ],
      },
    ],
  };
};
