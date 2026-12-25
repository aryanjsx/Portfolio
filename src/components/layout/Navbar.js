"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMoon, HiSun } from "react-icons/hi";
import { useTheme } from "../../context/ThemeContext";
import { greeting } from "../../data/greeting";

export const NAV_LINKS = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/education", label: "Education" },
  { href: "/developer", label: "Open source" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { themeName, toggleTheme } = useTheme();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="nav">
        <div className="container nav__inner">
          <Link href="/" className="nav__brand">
            {greeting.full_name}
          </Link>
          <nav className="nav__links" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav__link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${themeName === "dark" ? "light" : "dark"} theme`}
          >
            {themeName === "dark" ? <HiSun aria-hidden="true" /> : <HiMoon aria-hidden="true" />}
          </button>
        </div>
      </header>
    </>
  );
}
