"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { aboutLinks, currentLink, mainLinks, residentLink, type NavLink } from "./navigation";
import styles from "./Header.module.css";

/** Pixels from the top of the page before the header starts to hide on phones */
const HIDE_AFTER = 160;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const aboutButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  /* The page behind the menu must not scroll or take the focus */
  useEffect(() => {
    if (!menuOpen) return;
    const behind = document.querySelectorAll("main, footer");
    behind.forEach((element) => element.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    // A tablet that turns to landscape loses the button that closes the menu
    const computer = matchMedia("(min-width: 1000px)");
    const close = () => setMenuOpen(false);
    computer.addEventListener("change", close);
    return () => {
      computer.removeEventListener("change", close);
      behind.forEach((element) => element.removeAttribute("inert"));
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && !aboutOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      (menuOpen ? menuButton : aboutButton).current?.focus();
      setMenuOpen(false);
      setAboutOpen(false);
    };
    const closeOnClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!aboutButton.current?.parentElement?.contains(target)) setAboutOpen(false);
      // A sheet from the bar at the lower edge replaces the menu
      if (target.closest("[aria-haspopup=dialog]")) setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("click", closeOnClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("click", closeOnClick);
    };
  }, [menuOpen, aboutOpen]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setScrolledDown(y > last && y > HIDE_AFTER);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = ({ href, label }: NavLink, className?: string) => (
    <Link
      key={href}
      href={href}
      className={className}
      aria-current={currentLink(pathname, href)}
      onClick={() => {
        setMenuOpen(false);
        setAboutOpen(false);
      }}
    >
      {label}
    </Link>
  );

  return (
    <>
      <header className={`${styles.header} ${scrolledDown && !menuOpen ? styles.hidden : ""}`}>
        <div className={`container ${styles.row}`}>
          <Link href="/" className={styles.logo}>
            <Image
              src="/images/sbmpp-logo.svg"
              alt="SBMPP, strona główna"
              width={100}
              height={56}
              priority
            />
          </Link>
          <Link href="/ogloszenia/jubileusz" className={styles.badge}>
            <Image
              src="/images/jubileusz.svg"
              alt="Jubileusz 100-lecia"
              width={129}
              height={49}
              priority
            />
          </Link>
          <nav className={styles.nav} aria-label="Główna">
            <div className={styles.about}>
              <button
                ref={aboutButton}
                type="button"
                aria-expanded={aboutOpen}
                aria-controls="o-nas"
                data-current={aboutLinks.some(({ href }) => href === pathname) || undefined}
                onClick={() => setAboutOpen(!aboutOpen)}
              >
                O nas
              </button>
              <div id="o-nas" className={styles.aboutList} hidden={!aboutOpen}>
                {aboutLinks.map((item) => link(item))}
              </div>
            </div>
            {mainLinks.map((item) => link(item))}
            {link(residentLink, "button")}
          </nav>
          <button
            ref={menuButton}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i />
            <span>{menuOpen ? "Zamknij" : "Menu"}</span>
          </button>
        </div>
      </header>
      <div id="menu" className={styles.menu} hidden={!menuOpen}>
        <nav aria-label="Menu">
          {link({ href: "/", label: "Strona główna" })}
          {[...mainLinks, ...aboutLinks].map((item) => link(item))}
          {link(residentLink, "button button-wide")}
        </nav>
      </div>
    </>
  );
}
