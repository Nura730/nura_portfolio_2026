
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[790px] overflow-hidden bg-white px-5 pt-32 md:min-h-[850px]"
    >
      <div className="relative mx-auto min-h-[700px] max-w-6xl">

        {/* Greeting */}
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

        {/* Decorative orange strokes */}
        <div className="absolute left-[15%] top-[37%] rotate-[-25deg] text-5xl text-orange-400">
          〰
        </div>

        <div className="absolute right-[18%] top-[17%] rotate-[-25deg] text-4xl text-orange-400">
          〰
        </div>

        {/* Testimonial / introduction */}
        <div className="absolute left-0 top-[43%] z-20 hidden max-w-[220px] md:block">
          <p className="text-4xl text-slate-700">“</p>
          <p className="text-sm font-semibold leading-6 text-slate-700">
            Curious mind. Practical builder.
            Passionate about solving real-world
            problems through technology.
          </p>
        </div>

        {/* Experience / focus */}
        <div className="absolute right-0 top-[43%] z-20 hidden text-right md:block">
          <div className="text-2xl tracking-widest text-orange-500">
            ★ ★ ★
          </div>
          <p className="mt-2 text-3xl font-bold">3+ Areas</p>
          <p className="text-sm">Development · Automation · Security</p>
        </div>

        {/* Peach circle */}
        <div className="absolute bottom-[-30px] left-1/2 h-[390px] w-[390px] -translate-x-1/2 rounded-t-full bg-[#ffb477] md:h-[480px] md:w-[530px]" />

        {/* Portrait */}
        <div className="absolute bottom-[-55px] left-1/2 z-10 h-[460px] w-full max-w-[420px] -translate-x-1/2 md:h-[500px] md:w-[420px]">
          <Image
  src="/images/nura-cutout-v2.png"
  alt="Nura"
  fill
  priority
  sizes="(max-width: 768px) 90vw, 420px"
  className="object-contain object-bottom"
/>
        </div>

        {/* CTA buttons */}
        <div className="absolute bottom-[55px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-black/20 p-1.5 shadow-lg backdrop-blur-md">
          <a
            href="#projects"
            className="rounded-full bg-orange-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Portfolio ↗
          </a>

          <a
            href="#contact"
            className="rounded-full px-5 py-3 text-sm font-medium text-white transition hover:bg-white/20"
          >
            Hire me
          </a>
        </div>
      </div>
    </section>
  );
}
