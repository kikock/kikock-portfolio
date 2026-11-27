import { useCallback } from "react";
import useSystemStore from "#store/system";
import type { Language } from "#types";
import { en } from "#i18n/locales/en";
import { zhCN } from "#i18n/locales/zh-CN";
import type {
  LocaleMessages,
  TranslationKey,
  TranslationParams,
} from "#i18n/types";

export const MESSAGES: LocaleMessages = {
  en,
  "zh-CN": zhCN,
};

export const SUPPORTED_LANGUAGES: {
  id: Language;
  label: string;
  shortLabel: string;
}[] = [
  { id: "en", label: "English", shortLabel: "EN" },
  { id: "zh-CN", label: "简体中文", shortLabel: "中" },
];

/**
 * 根据浏览器首选项检测默认界面语言，中文环境自动匹配简体中文。
 */
export const detectBrowserLanguage = (): Language => {
  if (typeof navigator === "undefined") return "en";
  const lang = (navigator.language || "").toLowerCase();
  return lang.startsWith("zh") ? "zh-CN" : "en";
};

/**
 * 执行词条查找与 `{{param}}` 模板插值替换。
 */
export const translate = (
  language: Language,
  key: TranslationKey,
  params?: TranslationParams
): string => {
  const dict = MESSAGES[language] ?? MESSAGES.en;
  let template = dict[key] ?? MESSAGES.en[key] ?? key;

  if (params) {
    for (const [paramKey, value] of Object.entries(params)) {
      template = template.replaceAll(`{{${paramKey}}}`, String(value));
    }
  }

  return template;
};

/**
 * React Hook：订阅当前系统语言并返回类型安全的 `t` 翻译函数。
 */
export const useTranslation = () => {
  const language = useSystemStore((state) => state.language);
  const setLanguage = useSystemStore((state) => state.setLanguage);
  const toggleLanguage = useSystemStore((state) => state.toggleLanguage);

  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) =>
      translate(language, key, params),
    [language]
  );

  return { language, setLanguage, toggleLanguage, t };
};

export type { Language, TranslationKey, TranslationParams };
