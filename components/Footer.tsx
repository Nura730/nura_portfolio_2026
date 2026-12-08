
const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Nura730",
    icon: "github" as const,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nura-dev",
    icon: "linkedin" as const,
  },
  {
    label: "Email",
    href: "mailto:arunshanmugavel12@gmail.com",
    icon: "email" as const,
  },
];


function SocialIcon({ type }: { type: "github" | "linkedin" | "email" }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.53.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18.5h-3v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7h-3V9h2.88v1.3h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.56 2 3.56 4.6v5.14Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white px-4 pb-6">
      <div className="mx-auto max-w-6xl rounded-t-2xl bg-[#242424] px-6 py-10 text-white md:px-10">

        {/* Footer Heading */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/20 pb-10 sm:flex-row sm:items-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let's Connect there
          </h2>

          <a
            href="mailto:arunshanmugavel12@gmail.com"
            className="rounded-full bg-[#ff853d] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#ed7028] hover:shadow-lg hover:shadow-orange-500/20"
          >
            Hire me ↗
          </a>
        </div>

        {/* Footer Columns */}
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr]">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff853d] text-sm font-bold text-white">
                A
              </span>
              <span className="text-lg font-bold tracking-wide">
                ARUN
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Developer and builder passionate about creating useful digital
              experiences through web development, AI, automation, and creative
              technology.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel={
                    social.label === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white transition hover:bg-[#ff853d]"
                >
                  <SocialIcon type={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-[#ff853d]">
              Navigation
            </h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/65 transition hover:text-[#ff853d]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-[#ff853d]">
              Contact
            </h3>

            <a
              href="mailto:arunshanmugavel12@gmail.com"
              className="break-all text-sm text-white/65 transition hover:text-[#ff853d]"
            >
              arunshanmugavel12@gmail.com
            </a>

            <h3 className="mb-3 mt-8 text-sm font-semibold text-[#ff853d]">
              Let's work together
            </h3>

            <a
              href="mailto:arunshanmugavel12@gmail.com?subject=Portfolio%20Inquiry"
              className="inline-flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-sm text-[#242424] transition hover:bg-[#ff853d] hover:text-white"
            >
              Send me an email
              <span className="font-bold">↗</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/20 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © 2026 ARUN. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="transition hover:text-[#ff853d]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
