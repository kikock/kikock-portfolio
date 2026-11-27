import type { Language } from "#types";

/**
 * 扁平化的多语言词条键集合，确保英文与简体中文词典结构严格一致。
 */
export interface TranslationSchema {
  // 通用
  "common.on": string;
  "common.off": string;
  "common.open": string;
  "common.close": string;
  "common.cancel": string;
  "common.done": string;
  "common.now": string;
  "common.reset": string;
  "common.custom": string;
  "common.default": string;
  "common.upload": string;
  "common.search": string;
  "common.loading": string;
  "common.light": string;
  "common.dark": string;
  "common.auto": string;

  // 窗口控制与平铺
  "window.close": string;
  "window.minimize": string;
  "window.zoom": string;
  "window.tile.fill": string;
  "window.tile.left": string;
  "window.tile.right": string;

  // 菜单栏与 Apple 菜单
  "navbar.appleMenu": string;
  "navbar.aboutThisMac": string;
  "navbar.systemSettings": string;
  "navbar.changeWallpaper": string;
  "navbar.restart": string;
  "navbar.spotlightSearch": string;
  "navbar.wifiOn": string;
  "navbar.wifiOff": string;
  "navbar.switchLanguage": string;

  // 应用菜单栏 (AppMenus)
  "menu.file": string;
  "menu.edit": string;
  "menu.view": string;
  "menu.go": string;
  "menu.window": string;
  "menu.help": string;
  "menu.aboutThisMac": string;
  "menu.settings": string;
  "menu.hideApp": string;
  "menu.quitApp": string;
  "menu.closeWindow": string;
  "menu.undo": string;
  "menu.redo": string;
  "menu.cut": string;
  "menu.copy": string;
  "menu.paste": string;
  "menu.selectAll": string;
  "menu.minimize": string;
  "menu.zoom": string;
  "menu.missionControl": string;
  "menu.bringAllToFront": string;
  "menu.appHelp": string;
  "menu.getInTouch": string;
  "menu.newFinderWindow": string;
  "menu.openTerminal": string;
  "menu.asIcons": string;
  "menu.asList": string;
  "menu.hideSidebar": string;
  "menu.resume": string;
  "menu.gallery": string;
  "menu.safari": string;
  "menu.back": string;
  "menu.forward": string;
  "menu.reloadPage": string;
  "menu.startPage": string;
  "menu.downloadResume": string;
  "menu.toggleAppearance": string;
  "menu.spotlight": string;

  // 桌面右键菜单
  "desktopMenu.newFinder": string;
  "desktopMenu.openTerminal": string;
  "desktopMenu.changeWallpaper": string;
  "desktopMenu.enterLightMode": string;
  "desktopMenu.enterDarkMode": string;
  "desktopMenu.aboutThisMac": string;

  // Dock
  "dock.open": string;
  "dock.hide": string;
  "dock.show": string;
  "dock.quit": string;
  "dock.emptyTrash": string;

  // 控制中心
  "cc.title": string;
  "cc.wifi": string;
  "cc.bluetooth": string;
  "cc.airdrop": string;
  "cc.airdrop.off": string;
  "cc.airdrop.contacts": string;
  "cc.airdrop.everyone": string;
  "cc.focus": string;
  "cc.focusTitle": string;
  "cc.focusSettings": string;
  "cc.back": string;
  "cc.display": string;
  "cc.sound": string;
  "cc.output": string;
  "cc.nowPlaying": string;
  "cc.notPlaying": string;
  "cc.darkMode": string;
  "cc.wallpaper": string;

  // 通知中心
  "nc.title": string;
  "nc.close": string;
  "nc.silencedTitle": string;
  "nc.silencedDesc": string;
  "nc.newBlogPost": string;
  "nc.projectsInWork": string;
  "nc.openFinderDesc": string;
  "nc.openToProjects": string;
  "nc.contactDesc": string;
  "nc.elsewhere": string;

  // Spotlight
  "spotlight.placeholder": string;
  "spotlight.noResults": string;
  "spotlight.mode.app": string;
  "spotlight.mode.file": string;
  "spotlight.mode.action": string;
  "spotlight.mode.clip": string;
  "spotlight.cat.app": string;
  "spotlight.cat.action": string;
  "spotlight.cat.article": string;
  "spotlight.cat.link": string;
  "spotlight.cat.clipboard": string;
  "spotlight.action.toggleDark": string;
  "spotlight.action.toggleLight": string;
  "spotlight.action.missionControl": string;
  "spotlight.action.downloadResume": string;
  "spotlight.action.copyEmail": string;
  "spotlight.action.emptyTrash": string;

  // 系统设置 (桌面 & 移动)
  "settings.title": string;
  "settings.mobileTitle": string;
  "settings.appearance": string;
  "settings.appearanceHint": string;
  "settings.appearanceMobileHint": string;
  "settings.appearanceAutoSuffix": string;
  "settings.language": string;
  "settings.languageHint": string;
  "settings.liquidGlass": string;
  "settings.liquidGlassReducedHint": string;
  "settings.liquidGlassHint": string;
  "settings.liquidGlassUltraclear": string;
  "settings.liquidGlassFullyTinted": string;
  "settings.liquidGlassPercent": string;
  "settings.accentColor": string;
  "settings.accentHint": string;
  "settings.iconStyle": string;
  "settings.iconStyleHint": string;
  "settings.transparency": string;
  "settings.transparencyAuto": string;
  "settings.transparencyReduced": string;
  "settings.transparencyHint": string;
  "settings.wallpaper": string;
  "settings.wallpaperHint": string;
  "settings.uploadAlert": string;
  "settings.uploadPhoto": string;
  "settings.resetDefault": string;

  // 关于本机
  "about.title": string;
  "about.subtitle": string;
  "about.moreInfo": string;
  "about.spec.chip": string;
  "about.spec.memory": string;
  "about.spec.startupDisk": string;
  "about.spec.graphics": string;
  "about.spec.styling": string;
  "about.spec.serial": string;
  "about.spec.macos": string;

  // 联系我
  "contact.title": string;
  "contact.heading": string;
  "contact.description": string;

  // 简历
  "resume.title": string;
  "resume.download": string;
  "resume.loading": string;

  // 终端
  "terminal.title": string;
  "terminal.techStack": string;
  "terminal.placeholder": string;
  "terminal.welcome": string;
  "terminal.helpHint": string;

  // 访达 / Safari / 相册
  "finder.favorites": string;
  "finder.myProjects": string;
  "finder.emptyFolder": string;
  "finder.loc.work": string;
  "finder.loc.about": string;
  "finder.loc.resume": string;
  "finder.loc.trash": string;
  "finder.col.name": string;
  "finder.col.kind": string;
  "finder.itemCountOne": string;
  "finder.itemCount": string;
  "finder.kind.folder": string;
  "finder.kind.txt": string;
  "finder.kind.url": string;
  "finder.kind.img": string;
  "finder.kind.fig": string;
  "finder.kind.pdf": string;
  "finder.kind.document": string;
  "photos.title": string;
  "photos.library": string;
  "photos.memories": string;
  "photos.places": string;
  "photos.people": string;
  "photos.favorites": string;
  "safari.title": string;
  "safari.favorites": string;
  "safari.blogTitle": string;
  "safari.readMore": string;
  "safari.refusedTitle": string;
  "safari.refusedDesc": string;
  "safari.openNewTab": string;

  // 应用名称 & 常量名称映射
  "app.finder": string;
  "app.safari": string;
  "app.photos": string;
  "app.contact": string;
  "app.terminal": string;
  "app.resume": string;
  "app.settings": string;
  "app.about": string;
  "app.whiteboard": string;
  "app.trash": string;

  // 共创白板
  "whiteboard.title": string;
  "whiteboard.pen": string;
  "whiteboard.highlighter": string;
  "whiteboard.eraser": string;
  "whiteboard.undo": string;
  "whiteboard.clear": string;
  "whiteboard.export": string;
  "whiteboard.hint": string;

  "iconStyle.default": string;
  "iconStyle.dark": string;
  "iconStyle.clear": string;
  "iconStyle.tinted": string;

  "focus.dnd": string;
  "focus.work": string;
  "focus.personal": string;
  "focus.sleep": string;
  "focus.gaming": string;

  "sound.macbook": string;
  "sound.airpods": string;
  "sound.homepod": string;
}

export type TranslationKey = keyof TranslationSchema;

export type TranslationParams = Record<string, string | number>;

export type LocaleMessages = Record<Language, TranslationSchema>;
