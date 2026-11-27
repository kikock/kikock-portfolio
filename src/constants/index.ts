import type {
  Accent,
  BlogPost,
  BrowserFavorite,
  DockApp,
  FinderItem,
  FocusMode,
  IconStyle,
  SoundOutput,
  Social,
  TechStackEntry,
  Wallpaper,
  WindowKey,
  WindowState,
} from "#types";

interface NavLink {
  id: number;
  name: string;
  type: WindowKey;
}

interface NavIcon {
  id: number;
  img: string;
  action?: "spotlight" | "wifi";
}

interface PhotosLink {
  id: number;
  icon: string;
  title: string;
}

interface GalleryImage {
  id: number;
  img: string;
}

interface AboutSpec {
  label: string;
  value: string;
}

const navLinks: NavLink[] = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons: NavIcon[] = [
  {
    id: 1,
    img: "/icons/wifi.svg",
    action: "wifi",
  },
  {
    id: 2,
    img: "/icons/search.svg",
    action: "spotlight",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
];

const wallpapers: Wallpaper[] = [
  /*
   * macOS 27's own set, from Apple's release images. Apple's default is the
   * abstract one — the same artwork iOS 27 ships — and it is dynamic: a
   * light picture and a dark one, following the appearance. The two bridge
   * photographs are the optional pair Apple added in beta 3; Sunset is the
   * one this desktop opens on (see DEFAULT_WALLPAPER).
   *
   * Desktop copies are 2880 wide. The phone copies are sized by *height*
   * (1100px), not width like Sequoia's: these are wider than 16:10, and a
   * portrait screen crops the sides off, so a width-sized copy would be
   * upscaled to fill the height. Made with:
   *   sharp(src).resize({ width: 2880 }).webp({ quality: 82 })
   *   sharp(src).resize({ height: 1100 }).webp({ quality: 78 })
   */
  {
    id: "golden-gate",
    name: "Golden Gate",
    type: "image",
    value: "/images/golden-gate-light.webp",
    mobileValue: "/images/golden-gate-light-mobile.webp",
    dark: {
      value: "/images/golden-gate-dark.webp",
      mobileValue: "/images/golden-gate-dark-mobile.webp",
    },
  },
  {
    id: "golden-gate-sunset",
    name: "Golden Gate Sunset",
    type: "image",
    value: "/images/golden-gate-sunset.webp",
    mobileValue: "/images/golden-gate-sunset-mobile.webp",
  },
  {
    id: "golden-gate-night",
    name: "Golden Gate Night",
    type: "image",
    value: "/images/golden-gate-night.webp",
    mobileValue: "/images/golden-gate-night-mobile.webp",
  },
  {
    /*
     * Lake at dusk, which is what 26 ships: deep water at the top of the
     * screen opening into cyan at the shoreline.
     *
     * The first stop has to be the one the menu bar sits over, because that is
     * the end `wallpaperNeedsDarkText` samples — it reads the first hex in this
     * string and nothing else. Dark there, so the bar keeps its white glyphs.
     */
    id: "tahoe",
    name: "Tahoe",
    type: "gradient",
    value:
      "linear-gradient(168deg, #0a1f3d 0%, #123a63 26%, #1b5b86 50%, #2a7f9b 74%, #4aa6a8 100%)",
  },
  {
    id: "sequoia",
    name: "Sequoia",
    type: "image",
    value: "/images/wallpaper.webp",
    /* 2880px of wallpaper on a 390px screen, at five times the weight. Made
       with: sharp(value).resize({ width: 1440 }).webp({ quality: 82 }) */
    mobileValue: "/images/wallpaper-mobile.webp",
  },
  /*
   * The four before Sequoia, each Apple's own default and each dynamic — a
   * light picture and a dark one, as they shipped. From Stephen Hackett's
   * archive of the originals (512pixels.net), which are 6016px squares that
   * macOS centre-crops to the screen; the desktop copies are that crop at
   * 16:10, the phone copies keep the whole square so a portrait screen still
   * has picture top to bottom. Made with:
   *   sharp(src)
   *     .resize({ width: 2880, height: 1800, fit: "cover" })
   *     .webp({ quality: 82 })
   *   sharp(src).resize({ width: 1100, height: 1100 }).webp({ quality: 78 })
   * Big Sur is a photograph with far more detail than the abstracts, and takes
   * quality 72 to come in under 1MB; at 2x it is indistinguishable.
   *
   * The ids are the ones the gradients that stood in for these had, so a
   * visitor who picked one keeps it.
   */
  {
    id: "sonoma",
    name: "Sonoma",
    type: "image",
    value: "/images/sonoma-light.webp",
    mobileValue: "/images/sonoma-light-mobile.webp",
    dark: {
      value: "/images/sonoma-dark.webp",
      mobileValue: "/images/sonoma-dark-mobile.webp",
    },
  },
  {
    id: "ventura",
    name: "Ventura",
    type: "image",
    value: "/images/ventura-light.webp",
    mobileValue: "/images/ventura-light-mobile.webp",
    dark: {
      value: "/images/ventura-dark.webp",
      mobileValue: "/images/ventura-dark-mobile.webp",
    },
  },
  {
    id: "monterey",
    name: "Monterey",
    type: "image",
    value: "/images/monterey-light.webp",
    mobileValue: "/images/monterey-light-mobile.webp",
    dark: {
      value: "/images/monterey-dark.webp",
      mobileValue: "/images/monterey-dark-mobile.webp",
    },
  },
  {
    id: "bigsur",
    name: "Big Sur",
    type: "image",
    value: "/images/big-sur-light.webp",
    mobileValue: "/images/big-sur-light-mobile.webp",
    dark: {
      value: "/images/big-sur-dark.webp",
      mobileValue: "/images/big-sur-dark-mobile.webp",
    },
  },
  {
    id: "midnight",
    name: "Midnight",
    type: "gradient",
    value: "linear-gradient(180deg, #0b0b1f 0%, #1b1b3a 55%, #34345c 100%)",
  },
];

/**
 * The accent colours macOS offers. Every selection, highlight and focus ring
 * in the app is drawn from whichever one is picked.
 *
 * `on` is the text that sits on top: white everywhere except yellow, where it
 * would be unreadable — Apple ships that contrast, this does not have to.
 */
const accents: Accent[] = [
  { id: "blue", name: "Blue", value: "#0a84ff", on: "#ffffff" },
  { id: "purple", name: "Purple", value: "#a24bd6", on: "#ffffff" },
  { id: "pink", name: "Pink", value: "#f4479b", on: "#ffffff" },
  { id: "red", name: "Red", value: "#ff453a", on: "#ffffff" },
  { id: "orange", name: "Orange", value: "#ff9f0a", on: "#3d2600" },
  { id: "yellow", name: "Yellow", value: "#ffd60a", on: "#3d3000" },
  { id: "green", name: "Green", value: "#30d158", on: "#04310f" },
  { id: "graphite", name: "Graphite", value: "#8e8e93", on: "#ffffff" },
];

const iconStyles: { id: IconStyle; name: string }[] = [
  { id: "default", name: "Default" },
  { id: "dark", name: "Dark" },
  { id: "clear", name: "Clear" },
  { id: "tinted", name: "Tinted" },
];

/*
 * The icons are this Mac's own, rendered from macOS 27 itself — NSWorkspace's
 * icon for each app bundle and AppKit's two Trash images, drawn under the
 * Light appearance at 512px and saved as 256px WebP. Rendered rather than
 * collected, every one sits on the same grid: the artwork square is 85.9% of
 * the canvas for all five apps, where the older set varied file to file and
 * read as different sizes side by side in the dock.
 */
const dockApps: DockApp[] = [
  {
    id: "finder",
    name: "Portfolio",
    icon: "finder.webp",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Safari",
    icon: "safari.webp",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery",
    icon: "photos.webp",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact",
    icon: "contact.webp",
    canOpen: true,
  },
  {
    id: "whiteboard",
    name: "Whiteboard",
    icon: "whiteboard.svg",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Terminal",
    icon: "terminal.webp",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Trash",
    icon: "trash.webp",
    canOpen: true,
    // The dock's one divider: apps on the left, files and Trash on the right
    separatorBefore: true,
  },
];

const blogPosts: BlogPost[] = [
  {
    id: 1,
    date: "2026",
    title: "哔哩哔哩 — Bilibili 技术与创作主页",
    image: "/images/blog1.webp",
    link: "https://www.bilibili.com/",
  },
  {
    id: 2,
    date: "2026",
    title: "Google AI / Gemini 前沿探索与开发者生态",
    image: "/images/blog2.webp",
    link: "https://ai.google/",
  },
  {
    id: 3,
    date: "2026",
    title: "X (@kikock1987) — AI 与全栈工程动态",
    image: "/images/blog3.webp",
    link: "https://x.com/kikock1987",
  },
];

/**
 * Safari's Start Page.
 */
const browserFavorites: BrowserFavorite[] = [
  { title: "kikock 官网", url: "https://home.34462958.xyz/", color: "#1f2937" },
  { title: "Bilibili", url: "https://www.bilibili.com/", color: "#fb7299" },
  { title: "Google", url: "https://www.google.com/webhp?igu=1", color: "#4285f4" },
  { title: "X", url: "https://x.com/kikock1987", color: "#111827" },
  { title: "Gemini", url: "https://gemini.google.com/", color: "#2563eb" },
  { title: "ChatGPT", url: "https://chatgpt.com/", color: "#10a37f" },
  { title: "Claude", url: "https://claude.ai/", color: "#d97706" },
  { title: "Hugging Face", url: "https://huggingface.co/", color: "#f59e0b" },
];

const techStack: TechStackEntry[] = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo", "Swift", "SwiftUI"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "Hono"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Docker"],
  },
];

const socials: Social[] = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/kikock",
  },
  {
    id: 2,
    text: "我的官网",
    icon: "/icons/atom.svg",
    bg: "#4bcb63",
    link: "https://home.34462958.xyz",
  },
  {
    id: 3,
    text: "Twitter/X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://x.com/kikock1987",
  },
];

const photosLinks: PhotosLink[] = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery: GalleryImage[] = [
  {
    id: 1,
    img: "/images/gal1.webp",
  },
  {
    id: 2,
    img: "/images/gal2.webp",
  },
  {
    id: 3,
    img: "/images/gal3.webp",
  },
  {
    id: 4,
    img: "/images/gal4.webp",
  },
];

const aboutSpecs: AboutSpec[] = [
  { label: "Chip", value: "React 19 (8-core Hooks)" },
  { label: "Memory", value: "Zustand + Immer, unified" },
  { label: "Graphics", value: "GSAP 3 with Draggable" },
  { label: "Styling", value: "Tailwind CSS v4" },
  { label: "Serial Number", value: "SL-PORTFOLIO-2026" },
];

/**
 * The address the Contact window prints and Spotlight's actions write to the
 * clipboard. One copy, so the two can never disagree about where mail goes.
 */
const contactEmail = "contact@latodev.pro";

/**
 * The Focuses Control Center offers. Apple's own defaults, minus the ones that
 * only mean anything with a calendar or a car attached.
 */
const focusModes: FocusMode[] = [
  { id: "dnd", name: "Do Not Disturb", icon: "moon" },
  { id: "work", name: "Work", icon: "briefcase" },
  { id: "personal", name: "Personal", icon: "user" },
  { id: "sleep", name: "Sleep", icon: "bed" },
];

/** Where sound goes. Named after this Mac, which is the one in About This Mac. */
const soundOutputs: SoundOutput[] = [
  { id: "internal", name: "MacBook Pro Speakers", kind: "speakers" },
  { id: "airpods", name: "Sebastien's AirPods Pro", kind: "headphones" },
  { id: "display", name: "Studio Display", kind: "airplay" },
];

export {
  contactEmail,
  focusModes,
  soundOutputs,
  navLinks,
  navIcons,
  dockApps,
  wallpapers,
  accents,
  iconStyles,
  aboutSpecs,
  blogPosts,
  browserFavorites,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION: FinderItem = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1: repo-rover
    {
      id: 5,
      name: "repo-rover",
      icon: "/images/folder.webp",
      kind: "folder",
      folderColor: "blue",
      folderBadge: "code",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          description: [
            "repo-rover (TypeScript)",
            "一款专为 Windows 平台打造的高性能 Git 仓库全景探针与开发环境治理桌面应用。",
            "深度契合 Windows 11 Fluent Design 设计语言，基于 Tauri 2.x 与 Rust 高性能系统内核驱动。",
          ],
        },
        {
          id: 2,
          name: "github.com/kikock/repo-rover",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://github.com/kikock/repo-rover",
        },
      ],
    },

    // ▶ Project 2: mise-manager
    {
      id: 6,
      name: "mise-manager",
      icon: "/images/folder.webp",
      kind: "folder",
      folderColor: "teal",
      folderBadge: "briefcase",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          description: [
            "mise-manager (TypeScript)",
            "一款专为 Windows 平台打造的开发环境与工具版本管理桌面应用。",
            "深度契合 Windows 11 Fluent Design 设计语言，为 mise 赋予可视化操作体验。",
          ],
        },
        {
          id: 2,
          name: "github.com/kikock/mise-manager",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://github.com/kikock/mise-manager",
        },
      ],
    },

    // ▶ Project 3: face-access
    {
      id: 7,
      name: "face-access",
      icon: "/images/folder.webp",
      kind: "folder",
      folderColor: "orange",
      folderBadge: "lock",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          description: [
            "face-access (Python)",
            "基于轻量化深度学习与 RK3588 三核 NPU 的人脸识别门禁服务平台。",
            "支持静默单目活体防伪与 Docker 一键部署。",
          ],
        },
        {
          id: 2,
          name: "github.com/kikock/face-access",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://github.com/kikock/face-access",
        },
      ],
    },

    // ▶ Project 4: antigravity-slash-helper
    {
      id: 8,
      name: "antigravity-slash-helper",
      icon: "/images/folder.webp",
      kind: "folder",
      folderColor: "purple",
      folderBadge: "star",
      children: [
        {
          id: 1,
          name: "README.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          description: [
            "antigravity-slash-helper (TypeScript)",
            "Google Antigravity IDE 核心斜杠命令选择菜单、全量中文提炼与健康度管理扩展。",
          ],
        },
        {
          id: 2,
          name: "github.com/kikock/antigravity-slash-helper",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://github.com/kikock/antigravity-slash-helper",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION: FinderItem = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [],
};

const RESUME_LOCATION: FinderItem = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [],
};

const TRASH_LOCATION: FinderItem = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.webp",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/trash-1.webp",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.webp",
      kind: "file",
      fileType: "img",
      imageUrl: "/images/trash-2.webp",
    },
  ],
};

export const locations: Record<string, FinderItem> = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_DEFAULTS: WindowState = {
  isOpen: false,
  isMinimized: false,
  tile: null,
  hasOpened: false,
  zIndex: INITIAL_Z_INDEX,
  data: null,
};

const WINDOW_CONFIG: Record<WindowKey, WindowState> = {
  finder: { ...WINDOW_DEFAULTS },
  contact: { ...WINDOW_DEFAULTS },
  resume: { ...WINDOW_DEFAULTS },
  safari: { ...WINDOW_DEFAULTS },
  photos: { ...WINDOW_DEFAULTS },
  terminal: { ...WINDOW_DEFAULTS },
  txtfile: { ...WINDOW_DEFAULTS },
  imgfile: { ...WINDOW_DEFAULTS },
  settings: { ...WINDOW_DEFAULTS },
  about: { ...WINDOW_DEFAULTS },
  whiteboard: { ...WINDOW_DEFAULTS },
};

/**
 * Everything that is a window or system chrome — i.e. everything that is *not*
 * the bare desktop. A right-click inside any of it should
 * be left alone. Windows are derived from the config so a new one is covered
 * the moment it is registered.
 */
const NON_DESKTOP_SELECTOR = [
  "nav",
  "#dock",
  "#welcome",
  "#spotlight",
  "#control-center",
  "#notification-center",
  ".mission-control",
  ".context-menu",
  ...Object.keys(WINDOW_CONFIG).map((key) => `#${key}`),
].join(", ");

export { INITIAL_Z_INDEX, WINDOW_CONFIG, NON_DESKTOP_SELECTOR };
