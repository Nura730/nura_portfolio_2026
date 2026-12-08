
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[1300px] overflow-hidden bg-white px-5 pt-32 md:min-h-[850px]"
    >
      <div className="relative mx-auto min-h-[1180px] max-w-6xl md:min-h-[700px]">

        {/* Greeting and heading */}
        <div className="relative z-20 text-center">
          <span className="inline-flex items-center rounded-full border border-neutral-700 px-5 py-2 text-sm">
            Hello! <span className="ml-2 text-orange-500">✳</span>
          </span>

          <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            I'm <span className="text-orange-500">Arun,</span>
            <br />
            Developer & Builder
          </h1>
        </div>

        {/* Decorative strokes */}
        <div className="absolute left-[15%] top-[37%] rotate-[-25deg] text-5xl text-orange-400">
          〰
        </div>

        <div className="absolute right-[18%] top-[17%] hidden rotate-[-25deg] text-4xl text-orange-400 md:block">
          〰
        </div>

        {/* Desktop introduction */}
        <div className="absolute left-0 top-[43%] z-20 hidden max-w-[220px] md:block">
          <p className="text-4xl text-slate-700">“</p>
          <p className="text-sm font-semibold leading-6 text-slate-700">
            Curious mind. Practical builder.
            Passionate about solving real-world
            problems through technology.
          </p>
        </div>

        {/* Desktop focus */}
        <div className="absolute right-0 top-[43%] z-20 hidden text-right md:block">
          <div className="text-2xl tracking-widest text-orange-500">
            ★ ★ ★
          </div>
          <p className="mt-2 text-3xl font-bold">3+ Areas</p>
          <p className="text-sm">
            Development · Automation · Security
          </p>
        </div>

        {/* Peach arch */}
        <div className="absolute bottom-[270px] left-1/2 h-[390px] w-[390px] -translate-x-1/2 rounded-t-full bg-[#ffb477] md:bottom-[-30px] md:h-[480px] md:w-[530px]" />

        {/* Portrait */}
        <div className="absolute bottom-[300px] left-1/2 z-10 h-[460px] w-full max-w-[420px] -translate-x-1/2 md:bottom-[-55px] md:h-[500px] md:w-[420px]">
          <Image
            src="/images/nura-cutout-v2.png"
            alt="Arun"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-contain object-bottom"
          />
        </div>

        {/* CTA buttons */}
        <div className="absolute bottom-[360px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-white/70 bg-black/30 p-1.5 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-xl md:bottom-[55px]">
          <a
            href="#projects"
            className="rounded-full bg-orange-500 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg sm:px-7 sm:text-sm"
          >
            Portfolio ↗
          </a>

          <a
            href="#contact"
            className="rounded-full px-3 py-3 text-xs font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-5 sm:text-sm"
          >
            Hire me
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-3 py-3 text-xs font-medium text-white transition-all duration-300 hover:bg-white/20 sm:px-5 sm:text-sm"
          >
            Resume ↗
          </a>
        </div>

        {/* Mobile introduction and focus */}
        <div className="absolute left-0 right-0 top-[930px] z-20 flex flex-col items-center gap-8 text-center md:hidden">
          <div className="max-w-[290px]">
            <p className="mb-1 text-3xl text-slate-700">“</p>
            <p className="text-sm font-semibold leading-6 text-slate-700">
              Curious mind. Practical builder.
              Passionate about solving real-world
              problems through technology.
            </p>
          </div>

          <div>
            <div className="text-2xl tracking-widest text-orange-500">
              ★ ★ ★
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              3+ Areas
            </p>
            <p className="text-sm text-slate-700">
              Development · Automation · Security
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
