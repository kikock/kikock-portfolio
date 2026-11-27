import { aboutSpecs, techStack } from "#constants/index";
import { translate } from "#i18n/index";
import type { Language } from "#types";

/**
 * The shell behind the desktop's terminal window.
 *
 * Everything here is presentation-free: it turns a typed line into lines of
 * output, and asks the caller to perform anything with a side effect. That
 * separation was built when the phone had a terminal too and the two disagreed
 * about what "open safari" *means*; the phone has none now — iOS ships no
 * terminal — but the injection is worth keeping, since it is what lets this be
 * tested without a window to render into. See `terminal.test.ts`.
 */

export type TerminalLineKind = "input" | "output" | "error";

export interface TerminalLine {
  text: string;
  kind: TerminalLineKind;
}

/** Every app the terminal knows how to open, named the same way in both shells. */
export type TerminalTarget =
  | "finder"
  | "safari"
  | "photos"
  | "contact"
  | "resume"
  | "terminal"
  | "settings"
  | "about"
  | "whiteboard"
  | "trash";

export interface TerminalHandlers {
  open: (target: TerminalTarget) => void;
  exit: () => void;
}

/** What `ls` prints. The canonical name for each target lives here. */
const APPS: { target: TerminalTarget; nameEn: string; nameZh: string }[] = [
  { target: "finder", nameEn: "kikock OS", nameZh: "kikock OS 访达" },
  { target: "safari", nameEn: "Safari", nameZh: "Safari 浏览器" },
  { target: "photos", nameEn: "Gallery", nameZh: "照片图库" },
  { target: "contact", nameEn: "Contact", nameZh: "联系我" },
  { target: "resume", nameEn: "Resume", nameZh: "个人简历" },
  { target: "terminal", nameEn: "Terminal", nameZh: "终端" },
  { target: "whiteboard", nameEn: "Whiteboard", nameZh: "共创白板" },
  { target: "settings", nameEn: "Settings", nameZh: "系统设置" },
  { target: "about", nameEn: "About", nameZh: "关于本机" },
  { target: "trash", nameEn: "Trash", nameZh: "废纸篓" },
];

/**
 * Names a visitor might reasonably type, resolved to a target. Every canonical
 * name is its own alias so the table is the single thing `open` consults.
 */
const ALIASES: Record<string, TerminalTarget> = {
  ...Object.fromEntries(APPS.map(({ target }) => [target, target])),
  portfolio: "finder",
  projects: "finder",
  work: "finder",
  files: "finder",
  articles: "safari",
  blog: "safari",
  posts: "safari",
  gallery: "photos",
  pics: "photos",
  cv: "resume",
  me: "about",
  board: "whiteboard",
  draw: "whiteboard",
  preferences: "settings",
  email: "contact",
};

export const PROMPT = "kikock@os ~ %";

const HELP_TEXT_EN = [
  "Available commands:",
  "  help              show this help",
  "  ls                list installed apps",
  "  open <app>        open an app (e.g. open whiteboard)",
  "  stack             print my tech stack",
  "  neofetch          system info",
  "  whoami            who is behind this OS",
  "  date              current date and time",
  "  echo <text>       print text",
  "  clear             clear the screen",
  "  exit              close the terminal",
];

const HELP_TEXT_ZH = [
  "可用命令：",
  "  help              显示此帮助信息",
  "  ls                列出已安装的应用程序",
  "  open <app>        打开应用（例如 open whiteboard）",
  "  stack             查看技术栈",
  "  neofetch          显示系统概览信息",
  "  whoami            关于 kikock",
  "  date              显示当前日期与时间",
  "  echo <text>       输出指定文本",
  "  clear             清空终端屏幕",
  "  exit              关闭终端窗口",
];

/** Handy on a phone, where nobody wants to type these out. */
export const SUGGESTED_COMMANDS = [
  "help",
  "whoami",
  "stack",
  "ls",
  "neofetch",
  "open portfolio",
];

export const initialLines = (language: Language = "en"): TerminalLine[] => [
  {
    text: `Last login: ${new Date().toDateString()} on ttys001`,
    kind: "output",
  },
  { text: translate(language, "terminal.welcome"), kind: "output" },
  { text: translate(language, "terminal.helpHint"), kind: "output" },
];

/**
 * `clear` is the one command whose effect is on the transcript itself, which
 * only the component holding that state can do — so it is recognised here and
 * carried out there, rather than being routed through a handler that would then
 * have to undo the echoed prompt line.
 */
export const isClearCommand = (raw: string) =>
  raw.trim().toLowerCase() === "clear";

const print = (
  texts: string[],
  kind: TerminalLineKind = "output"
): TerminalLine[] => texts.map((text) => ({ text, kind }));

export const runCommand = (
  raw: string,
  handlers: TerminalHandlers,
  language: Language = "en"
): TerminalLine[] => {
  const isZh = language === "zh-CN";
  const [command = "", ...args] = raw.trim().split(/\s+/);
  const arg = args.join(" ").toLowerCase();

  switch (command.toLowerCase()) {
    case "":
      return [];

    case "help":
      return print(isZh ? HELP_TEXT_ZH : HELP_TEXT_EN);

    case "ls":
      return print(
        APPS.map(
          ({ target, nameEn, nameZh }) =>
            `${target.padEnd(13)}${isZh ? nameZh : nameEn}`
        )
      );

    case "open": {
      if (!arg) {
        return print(
          [
            isZh
              ? "用法: open <应用名>  (输入 'ls' 查看可用应用)"
              : "usage: open <app>  (try 'ls')",
          ],
          "error"
        );
      }

      const target = ALIASES[arg];
      if (!target) {
        return print(
          [
            isZh
              ? `open: 未找到名为 '${arg}' 的应用`
              : `open: no app named '${arg}'`,
          ],
          "error"
        );
      }

      handlers.open(target);
      return print([isZh ? `正在打开 ${arg}…` : `Opening ${arg}…`]);
    }

    case "stack":
      return print(
        techStack.map(
          ({ category, items }) => `${category.padEnd(12)}${items.join(", ")}`
        )
      );

    case "neofetch":
      return print([
        "            ,--.       kikock@os",
        "           |oo  )      -------------------",
        "  _.------._  /        OS: kikock OS 1.0",
        isZh
          ? " (          `-.        主机: MacBook Pro (kikock 作品集版)"
          : " (          `-.        Host: MacBook Pro (kikock Edition)",
        "  \\            \\       Shell: zsh",
        isZh
          ? "   \\    (o)  (o)       运行时间: 自打开本标签页起"
          : "   \\    (o)  (o)       Uptime: since you opened this tab",
        ...aboutSpecs.map(
          ({ label, value }) => `                       ${label}: ${value}`
        ),
      ]);

    case "whoami":
      return print([
        isZh
          ? "kikock — 全栈与 AI 开发者。"
          : "kikock — Full-stack & AI Developer.",
        "TypeScript / React / Rust / Python / Tauri.",
      ]);

    case "date":
      return print([new Date().toString()]);

    case "echo":
      return print([args.join(" ")]);

    case "sudo":
      return print(
        [
          isZh
            ? "想得美 😄 本次越权尝试已被记录。"
            : "Nice try. This incident will be reported 😄",
        ],
        "error"
      );

    case "exit":
      handlers.exit();
      return [];

    default:
      return print(
        [
          isZh
            ? `zsh: 未找到命令: ${command}  (输入 'help' 查看帮助)`
            : `zsh: command not found: ${command}  (try 'help')`,
        ],
        "error"
      );
  }
};
