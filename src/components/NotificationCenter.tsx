import { useEffect, useRef } from "react";
import dayjs from "dayjs";

import { BellOff, X } from "lucide-react";

import { blogPosts, focusModes, locations, socials } from "#constants/index";
import { useTranslation } from "#i18n/index";
import type { TranslationKey } from "#i18n/types";
import useSystemStore from "#store/system";
import useWindowStore from "#store/window";

const projectCount = locations.work.children?.length ?? 0;

/**
 * Notifications are drawn from the real content rather than invented, so the
 * panel stays true as the portfolio changes: the newest post, what is actually
 * in Work, and a standing note. Each one opens the thing it is about.
 */
const useNotifications = () => {
  const { openWindow } = useWindowStore();
  const { t } = useTranslation();
  const [latest] = blogPosts;

  return [
    {
      id: "post",
      app: t("app.safari"),
      icon: "/images/safari.webp",
      title: latest.title,
      body: t("nc.newBlogPost"),
      time: latest.date,
      onClick: () => openWindow("safari"),
    },
    {
      id: "work",
      app: t("app.finder"),
      icon: "/images/finder.webp",
      title: t("nc.projectsInWork", { count: projectCount }),
      body: t("nc.openFinderDesc"),
      time: t("common.now"),
      onClick: () => openWindow("finder"),
    },
    {
      id: "hire",
      app: t("app.contact"),
      icon: "/images/contact.webp",
      title: t("nc.openToProjects"),
      body: t("nc.contactDesc"),
      time: t("common.now"),
      onClick: () => openWindow("contact"),
    },
  ];
};

const NotificationCenter = () => {
  const { notificationCenterOpen, setNotificationCenterOpen, focus } =
    useSystemStore();
  const { t } = useTranslation();
  const { openWindow } = useWindowStore();
  const notifications = useNotifications();
  const activeFocus = focusModes.find((mode) => mode.id === focus) ?? null;
  const focusLabel = activeFocus
    ? t(`focus.${activeFocus.id}` as TranslationKey)
    : "";
  const panelRef = useRef<HTMLElement>(null);
  const now = dayjs();

  useEffect(() => {
    if (!notificationCenterOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setNotificationCenterOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [notificationCenterOpen, setNotificationCenterOpen]);

  if (!notificationCenterOpen) return null;

  const dismiss = () => setNotificationCenterOpen(false);

  const run = (action: () => void) => {
    dismiss();
    action();
  };

  return (
    <>
      {/* Transparent, not dimmed — macOS slides the panel over an untouched
          desktop. It exists only to catch the click that closes the panel. */}
      <div className="notification-backdrop" onMouseDown={dismiss} />

      <aside
        id="notification-center"
        ref={panelRef}
        aria-label={t("nc.title")}
      >
        {/* 27 titles the column and gives it its own way out */}
        <header className="nc-head">
          <h3>{t("nc.title")}</h3>
          <button
            type="button"
            className="nc-close"
            onClick={dismiss}
            aria-label={t("nc.close")}
          >
            <X size={11} strokeWidth={2.75} />
          </button>
        </header>

        {/*
          A Focus silences notifications, which is the whole of what turning one
          on means. Without this the switch in Control Center would light up and
          change nothing — and the panel it changes is two clicks away, so the
          disconnect would be easy to notice.
        */}
        {activeFocus ? (
          <section className="notifications silenced" role="status">
            <BellOff size={20} aria-hidden="true" />
            <h4>{t("nc.silencedTitle")}</h4>
            <p>{t("nc.silencedDesc", { name: focusLabel })}</p>
          </section>
        ) : (
          <section className="notifications">
            {notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                className="notification"
                onClick={() => run(n.onClick)}
              >
                {/* The icon is the only mark of which app this is, so it is
                    named for a screen reader rather than left decorative */}
                <img src={n.icon} alt={n.app} />
                <div className="body">
                  <div className="head">
                    <h4>{n.title}</h4>
                    <span className="time">{n.time}</span>
                  </div>
                  <p>{n.body}</p>
                </div>
              </button>
            ))}
          </section>
        )}

        <section className="widgets">
          <div className="widget calendar">
            <span className="weekday">{now.format("dddd")}</span>
            <span className="day">{now.format("D")}</span>
            <span className="month">{now.format("MMMM YYYY")}</span>
          </div>

          <div className="widget links">
            <h4>{t("nc.elsewhere")}</h4>
            <ul>
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: social.bg }}
                    title={social.text}
                  >
                    <img src={social.icon} alt={social.text} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            className="widget resume"
            onClick={() => run(() => openWindow("resume"))}
          >
            <h4>Resume</h4>
            <p>Swift, SwiftUI, React, TypeScript</p>
            <span className="cta">Open PDF</span>
          </button>
        </section>
      </aside>
    </>
  );
};

export default NotificationCenter;
