
"use client";

import { useEffect, useState } from "react";

const leftLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
];

const rightLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const extraLinks = [
  { label: "More Builds", href: "#experiments" },
  { label: "Resume", href: "/resume.pdf" },
];

const allLinks = [
  ...leftLinks,
  ...rightLinks,
  ...extraLinks,
];

const sectionLinks = allLinks.filter(
  (link) => link.href.startsWith("#")
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  // Track the section currently visible on screen
useEffect(() => {
  const sections = sectionLinks
    .map((link) => document.getElementById(link.href.slice(1)))
    .filter((section): section is HTMLElement => section !== null)
    .sort((a, b) => {
      if (a === b) return 0;

      return a.compareDocumentPosition(b) &
        Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1;
    });

  const updateActiveSection = () => {
    setIsScrolled(window.scrollY > 40);
    const activationPoint = window.innerHeight * 0.35;

    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 5;

    if (atBottom && sections.length > 0) {
      setActiveSection(sections[sections.length - 1].id);
      return;
    }

    let currentSection = sections[0]?.id ?? "home";

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= activationPoint) {
        currentSection = section.id;
      }
    }

    setActiveSection(currentSection);
  };

  updateActiveSection();

  window.addEventListener("scroll", updateActiveSection, {
    passive: true,
  });
  window.addEventListener("resize", updateActiveSection);
  window.addEventListener("hashchange", updateActiveSection);

  return () => {
    window.removeEventListener("scroll", updateActiveSection);
    window.removeEventListener("resize", updateActiveSection);
    window.removeEventListener("hashchange", updateActiveSection);
  };
}, []);

  // Active link styling
  const isActive = (href: string) =>
    href === `#${activeSection}`;

  const linkClass = (href: string) =>
    `whitespace-nowrap rounded-full px-4 py-3 text-sm font-medium transition ${
      isActive(href)
        ? "bg-[#ff853d] text-white"
        : "text-white hover:text-orange-400"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#f5f3ef]/95 px-3 py-4 backdrop-blur-md md:px-8 md:py-5">
      <nav className="relative mx-auto max-w-[1256px]">

        {/* Desktop Navbar */}
        <div
  className={`hidden grid-cols-[1fr_auto_1fr] items-center rounded-full bg-[#171717] px-4 text-white shadow-xl transition-all duration-300 md:grid lg:px-6 ${
    isScrolled ? "h-[64px]" : "h-[74px]"
  }`}
>

          {/* Left Navigation */}
          <div className="flex items-center justify-start gap-1 lg:gap-2">
            {leftLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={linkClass(link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Center Logo */}
          <a
            href="#home"
            className="flex items-center justify-center gap-2 whitespace-nowrap text-lg font-extrabold tracking-wide"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff853d] text-white">
              A
            </span>
            ARUN
          </a>

          {/* Right Navigation */}
          <div className="flex items-center justify-end gap-1 lg:gap-2">
            {rightLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={linkClass(link.href)}
              >
                {link.label}
              </a>
            ))}

            {/* Resume opens in browser */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full px-4 py-3 text-sm font-medium text-white transition hover:text-orange-400"
            >
              Resume ↗
            </a>
          </div>
        </div>

        {/* Mobile Navbar */}
        <div
  className={`flex items-center justify-between rounded-full bg-[#171717] px-5 text-white shadow-xl transition-all duration-300 md:hidden ${
    isScrolled ? "h-14" : "h-16"
  }`}
>

          {/* Logo */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-lg font-extrabold tracking-wide"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff853d] text-white">
              A
            </span>
            ARUN
          </a>

          {/* Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full transition hover:bg-white/10"
          >
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition duration-300 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition duration-300 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          id="mobile-navigation"
          className={`absolute left-0 right-0 top-[76px] overflow-hidden rounded-3xl bg-[#171717] shadow-xl transition-all duration-300 md:hidden ${
            menuOpen
              ? "visible max-h-[520px] translate-y-0 opacity-100"
              : "invisible max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 p-4">
            {allLinks.map((link) => {
              const isResume = link.href === "/resume.pdf";

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isResume ? "_blank" : undefined}
                  rel={isResume ? "noopener noreferrer" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-5 py-3 text-sm font-medium transition ${
                    isActive(link.href)
                      ? "bg-[#ff853d] text-white"
                      : "text-white hover:bg-white/10 hover:text-[#ff853d]"
                  }`}
                >
                  {link.label}
                  {isResume && " ↗"}
                </a>
              );
            })}
          </div>
        </div>

      </nav>
    </header>
  );
}
