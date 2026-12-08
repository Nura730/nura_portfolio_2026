
const leftLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Service", href: "#services" },
];

const rightLinks = [
  { label: "Resume", href: "#resume" },
  { label: "Project", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-5 z-50 px-4 md:px-8">
      <nav className="mx-auto grid h-[74px] max-w-[1256px] grid-cols-[1fr_auto_1fr] items-center rounded-full bg-[#171717] px-4 text-white shadow-xl md:px-6">

        {/* Left navigation */}
        <div className="flex items-center justify-start gap-1 md:gap-3">
          {leftLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-3 text-xs font-medium transition md:px-5 md:text-sm ${
                index === 0
                  ? "bg-[#ff853d] text-white"
                  : "text-white hover:text-orange-400"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Center logo */}
        <a
          href="#home"
          className="flex items-center justify-center gap-2 whitespace-nowrap text-lg font-extrabold tracking-wide"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff853d] text-white">
            A
          </span>
          ARUN
        </a>

        {/* Right navigation */}
        <div className="flex items-center justify-end gap-1 md:gap-3">
          {rightLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-3 text-xs font-medium text-white transition hover:text-orange-400 md:px-5 md:text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

      </nav>
    </header>
  );
}
