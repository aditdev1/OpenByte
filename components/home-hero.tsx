"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { Circuitry } from "@phosphor-icons/react/dist/csr/Circuitry";
import { Devices } from "@phosphor-icons/react/dist/csr/Devices";
import { HandHeart } from "@phosphor-icons/react/dist/csr/HandHeart";
import { List } from "@phosphor-icons/react/dist/csr/List";
import { X } from "@phosphor-icons/react/dist/csr/X";
import styles from "../app/page.module.css";
import { RegistrationCountdown } from "./registration-countdown";
import { HACKATHON } from "../lib/hackathon";

const navigation = [
  { label: "OpenByte Hacks", href: "/hackathon/" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "/impact/" },
  { label: "Play", href: "/play/" },
  { label: "Get in touch", href: "#contact" },
];

export function HomeHero({ children, footer }: { children?: React.ReactNode; footer?: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLPictureElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let cancelled = false;
    let context: ReturnType<typeof import("gsap").gsap.context> | undefined;
    void import("gsap").then(({ gsap }) => {
      if (cancelled || media.matches) return;
      context = gsap.context(() => {
        gsap.fromTo(photoRef.current, { scale: 1.035 }, {
          scale: 1, duration: 1.1, ease: "power2.out",
        });
        gsap.fromTo("[data-hero-copy]", { y: 14 }, {
          y: 0, duration: 0.65, stagger: 0.06, ease: "power2.out",
        });
      }, rootRef);
    });

    const stopMotion = () => {
      if (media.matches) {
        context?.revert();
      }
    };
    media.addEventListener("change", stopMotion);
    return () => {
      cancelled = true;
      context?.revert();
      media.removeEventListener("change", stopMotion);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <div className={styles.page} ref={rootRef}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="OpenByte home">
          <img className={styles.brandLogo} src="/media/brand/openbyte-logo.webp"
            width={640} height={191} alt="OpenByte — Innovate, Connect, Empower" />
        </a>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </nav>
        <div className={styles.headerActions}>
          <a className={styles.donateLink} href="/donate/">Donate</a>
          <a className={styles.deviceButton} href="/devices/">
            Device access <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button ref={menuButtonRef} className={styles.menuButton} type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen} aria-controls="hero-navigation-panel"
            onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={23} aria-hidden="true" /> : <List size={23} aria-hidden="true" />}
          </button>
        </div>
        <nav className={styles.mobileNav} id="hero-navigation-panel" aria-label="Mobile navigation" hidden={!menuOpen}>
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
          <a href="/devices/" onClick={() => setMenuOpen(false)}>Device access</a>
          <a href="/donate/" onClick={() => setMenuOpen(false)}>Donate to OpenByte</a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className={`${styles.hero} ${styles.hacksHero}`} aria-labelledby="hero-title" data-hero-scene>
          <picture className={styles.photograph} ref={photoRef}>
            <source media="(max-width: 640px)" type="image/webp" srcSet="/media/student-project-800.webp" />
            <img src="/media/student-project-1200.webp"
              width={1200} height={900} fetchPriority="high" loading="eager" decoding="async"
              alt="Students presenting a website they built at a previous OpenByte coding workshop" data-hero-depth />
          </picture>
          <div className={styles.photoShade} aria-hidden="true" />
          <div className={styles.heroMeta}>
            <p>January 9, 2027 · Stone Bridge High School</p>
            <p>Register by January 4</p>
          </div>
          <div className={styles.heroContent}>
            <div className={styles.introduction}>
              <h1 id="hero-title" data-hero-copy>
                <span>OpenByte</span>
                <span>Hacks 2027.</span>
              </h1>
              <p className={styles.hacksTagline} data-hero-copy>A free hackathon for grades 7–12.</p>
              <p className={styles.description} data-hero-copy>
                Build an app, website or game in a day. Join beginner-friendly workshops, compete in your grade-level division, and take part in planned raffles. No coding experience needed.
              </p>
              <div className={`${styles.heroActions} ${styles.hacksActions}`} data-hero-copy>
                <a className={styles.primaryButton} href={HACKATHON.studentUrl} target="_blank" rel="noopener noreferrer" data-motion-link>
                  Register as a student <ArrowUpRight size={20} aria-hidden="true" />
                </a>
                <a className={styles.hacksSecondary} href="/hackathon/">
                  Event &amp; prizes <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className={styles.hacksPhotoCredit}>Student project presentations at a previous OpenByte workshop.</p>
          </div>
        </section>
        <RegistrationCountdown />
        <section className={styles.missionFeature} aria-labelledby="mission-title">
          <div className={styles.missionCopy}>
            <p className={styles.missionLabel}>About OpenByte · Ashburn, Virginia</p>
            <h2 id="mission-title">We’re students helping people learn technology.</h2>
            <p>We’re a student-led, fiscally sponsored nonprofit initiative expanding access to hands-on coding, electronics, everyday digital skills and donated technology.</p>
            <div className={styles.missionActions}>
              <a href="#programs" className={styles.missionPrimary}>Explore our programs <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a href="/impact/">Our impact <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
            <a href="#team" className={styles.missionTeam}>
              <img src="/media/hero/openbyte-team.webp" width={72} height={64} loading="lazy" decoding="async" alt="" />
              Meet the founders <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <figure className={styles.missionPhoto}>
            <picture>
              <source media="(max-width: 640px)" srcSet="/media/openbyte-workshops/workshop-mentoring.webp" />
              <img src="/media/openbyte-workshops/workshop-mentoring-wide.webp" width={1280} height={720} loading="lazy" decoding="async"
                alt="Students collaborating on Arduino electronics projects during an OpenByte workshop" />
            </picture>
            <figcaption>Hands-on learning at an OpenByte workshop.</figcaption>
          </figure>
        </section>
        <nav className={styles.programs} id="program-shortcuts" aria-label="Explore OpenByte programs">
          <a href="/classes/">
            <Circuitry className={styles.programIcon} size={26} weight="duotone" aria-hidden="true" />
            <span>Coding &amp; electronics</span>
            <ArrowRight className={styles.programArrow} size={19} aria-hidden="true" />
          </a>
          <a href="#contact">
            <HandHeart className={styles.programIcon} size={26} weight="duotone" aria-hidden="true" />
            <span>Everyday tech help</span>
            <ArrowRight className={styles.programArrow} size={19} aria-hidden="true" />
          </a>
          <a href="/devices/">
            <Devices className={styles.programIcon} size={26} weight="duotone" aria-hidden="true" />
            <span>Community device access</span>
            <ArrowRight className={styles.programArrow} size={19} aria-hidden="true" />
          </a>
        </nav>
        {children}
      </main>
      {footer}
    </div>
  );
}
