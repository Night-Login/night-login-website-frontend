"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import heroPhoto from "@public/assets/images/about/photo.jpg";
import styles from "@/modules/about/AboutPage.module.css";
import AboutDetailModal from "@/modules/about/components/AboutDetailModal";
import {
  ABOUT_INTRO,
  COMMUNITIES,
  MISSION_CONTENT,
  VISION_CONTENT,
  VISION_MISSION_DETAILS,
  type DetailModalKey,
} from "@/modules/about/data/aboutData";

type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "nl-about-theme";
const THEME_CHANGE_EVENT = "nl-about-theme-change";

function subscribeTheme(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

export default function AboutInteractive() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeModal, setActiveModal] = useState<DetailModalKey | null>(null);

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const isDark = theme === "dark";

  const toggleTheme = () => {
    const nextTheme: ThemeMode = isDark ? "light" : "dark";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const revealEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (revealEls.length === 0) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add(styles.isVisible));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.isVisible);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    revealEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const activeDetail = activeModal ? VISION_MISSION_DETAILS[activeModal] : null;

  return (
    <main ref={rootRef} className={styles.aboutRoot} data-theme={theme}>
      {/* =========================================================
           HERO BANNER ("Ab⏻ut Us" Interactive Power Toggle + Wave)
      ========================================================== */}
      <section className={styles.heroSection} id="about">
        <div className={styles.container}>
          <div className={styles.heroCard}>
            <Image
              src={heroPhoto}
              alt="Anggota Night Login DTETI FT UGM berkolaborasi bersama"
              fill
              priority
              sizes="(max-width: 1200px) 92vw, 1140px"
              className={styles.heroImg}
            />
            <div className={styles.heroOverlay} />

            {/* Night Login Geometric Mosaic Accent (subtle in Dark Mode) */}
            <div
              className={`${styles.heroMosaic} ${styles.heroMosaicTl}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div
              className={`${styles.heroMosaic} ${styles.heroMosaicTr}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className={styles.heroContent}>
              <span className={styles.heroEyebrow}>{ABOUT_INTRO.eyebrow}</span>

              <h1
                className={`${styles.heroTitle} ${styles.heroTitleInteractive}`}
              >
                <span className={styles.titleWord}>
                  Ab
                  <button
                    type="button"
                    className={styles.powerLetterBtn}
                    onClick={toggleTheme}
                    aria-pressed={isDark}
                    aria-label="Power On/Off: Ganti ke Dark Mode atau Light Mode"
                    title="Klik ikon Power untuk beralih Light / Dark Mode"
                  >
                    <svg
                      className={styles.powerIconSvg}
                      viewBox="0 0 64 68"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M19 18.5C12.8 23.1 9 30.4 9 38.5C9 51.5 19.3 62 32 62C44.7 62 55 51.5 55 38.5C55 30.4 51.2 23.1 45 18.5"
                        stroke="currentColor"
                        strokeWidth="9.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="32"
                        y1="6"
                        x2="32"
                        y2="33"
                        stroke="currentColor"
                        strokeWidth="9.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  ut
                </span>
                <span className={styles.titleWord}>Us</span>
              </h1>
            </div>

            {/* Wave divider adopts CSS var(--bg-page) so it adapts to Light/Dark */}
            <svg
              className={styles.heroWave}
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className={styles.heroWavePath}
                d="M0,48 C240,120 480,10 720,56 C960,102 1200,14 1440,62 L1440,120 L0,120 Z"
              />
            </svg>
          </div>

          {/* Centered "WHO ARE WE?" block */}
          <div className={`${styles.introBlock} ${styles.reveal}`} data-reveal>
            <h2 className={styles.introHeading}>{ABOUT_INTRO.heading}</h2>
            <p className={styles.introText}>{ABOUT_INTRO.description}</p>
            <div className={styles.introDivider} aria-hidden="true">
              <span className={styles.dotOutline} />
              <span className={styles.plusMark}>+</span>
              <span className={styles.dotRed} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           VISI & MISI SECTION (2 Kartu Kiri & Kanan)
      ========================================================== */}
      <section className={styles.vmSection} id="vision-mission">
        <div className={styles.container}>
          <div className={styles.vmGrid}>
            {/* KARTU KIRI: VISI */}
            <article className={`${styles.vmCard} ${styles.reveal}`} data-reveal>
              <div className={styles.vmAvatarWrap}>
                <div className={styles.vmAvatarRing}>
                  <Image
                    src={VISION_CONTENT.image}
                    alt={VISION_CONTENT.imageAlt}
                    className={styles.vmAvatarImg}
                  />
                </div>
                <span
                  className={`${styles.badgeFloat} ${styles.badgeRed}`}
                  aria-hidden="true"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <span
                  className={`${styles.badgeMini} ${styles.badgeDark}`}
                  aria-hidden="true"
                >
                  {VISION_CONTENT.badgeNumber}
                </span>
              </div>

              <div className={styles.vmBody}>
                <span className={styles.vmKicker}>{VISION_CONTENT.kicker}</span>
                <h3 className={styles.vmTitle}>{VISION_CONTENT.title}</h3>
                <p className={styles.vmDesc}>{VISION_CONTENT.description}</p>
              </div>

              <div className={styles.vmFooter}>
                <button
                  type="button"
                  className={`${styles.btnPill} ${styles.btnRed}`}
                  onClick={() => setActiveModal("vision")}
                >
                  {VISION_CONTENT.buttonLabel}
                </button>
              </div>
            </article>

            {/* KARTU KANAN: MISI */}
            <article className={`${styles.vmCard} ${styles.reveal}`} data-reveal>
              <div className={styles.vmAvatarWrap}>
                <div className={styles.vmAvatarRing}>
                  <Image
                    src={MISSION_CONTENT.image}
                    alt={MISSION_CONTENT.imageAlt}
                    className={styles.vmAvatarImg}
                  />
                </div>
                <span
                  className={`${styles.badgeFloat} ${styles.badgeDark}`}
                  aria-hidden="true"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  </svg>
                </span>
                <span
                  className={`${styles.badgeMini} ${styles.badgeRed}`}
                  aria-hidden="true"
                >
                  {MISSION_CONTENT.badgeNumber}
                </span>
              </div>

              <div className={styles.vmBody}>
                <span className={styles.vmKicker}>
                  {MISSION_CONTENT.kicker}
                </span>
                <h3 className={styles.vmTitle}>{MISSION_CONTENT.title}</h3>
                <ul className={styles.vmMissionList}>
                  {MISSION_CONTENT.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.vmFooter}>
                <button
                  type="button"
                  className={`${styles.btnPill} ${styles.btnDark}`}
                  onClick={() => setActiveModal("mission")}
                >
                  {MISSION_CONTENT.buttonLabel}
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
           OUR COMMUNITY SECTION (3 Kartu Komunitas Night Login)
      ========================================================== */}
      <section className={styles.communitySection} id="our-community">
        <div className={styles.container}>
          <div
            className={`${styles.communityFrameHeader} ${styles.reveal}`}
            data-reveal
          >
            <span
              className={`${styles.frameCorner} ${styles.cornerTl}`}
              aria-hidden="true"
            />
            <span
              className={`${styles.frameCorner} ${styles.cornerTr}`}
              aria-hidden="true"
            />
            <h2 className={styles.communityDisplayTitle}>Our Community</h2>
          </div>

          <div className={styles.projectsStack}>
            {COMMUNITIES.map((community) => {
              const textBlock = (
                <div className={styles.projectText}>
                  <h3 className={styles.projectTitle}>{community.title}</h3>
                  <p className={styles.projectDesc}>{community.description}</p>
                  <div className={styles.projectMeta}>
                    {community.tags.map((tag) => (
                      <span key={tag} className={styles.metaChip}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );

              const mediaBlock = (
                <div className={styles.projectMedia}>
                  <Image
                    src={community.image}
                    alt={community.imageAlt}
                    className={styles.projectImg}
                  />
                </div>
              );

              return (
                <article
                  key={community.id}
                  className={`${styles.projectCard} ${
                    community.reversed ? styles.projectCardReversed : ""
                  } ${styles.reveal}`}
                  data-reveal
                >
                  {community.reversed ? (
                    <>
                      {mediaBlock}
                      {textBlock}
                    </>
                  ) : (
                    <>
                      {textBlock}
                      {mediaBlock}
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AboutDetailModal
        detail={activeDetail}
        onClose={() => setActiveModal(null)}
      />
    </main>
  );
}
