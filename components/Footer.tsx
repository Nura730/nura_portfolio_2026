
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
    icon: "GH",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nura-dev",
    icon: "in",
  },
  {
    label: "Email",
    href: "mailto:arunshanmugavel12@gmail.com",
    icon: "@",
  },
];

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
                  {social.icon}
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
