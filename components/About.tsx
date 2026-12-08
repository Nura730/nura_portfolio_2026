
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 bg-[#f5f3ef] px-4 py-8 md:py-10"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-[30px] bg-[#f0f2f6] px-6 py-10 sm:px-8 md:grid-cols-2 md:gap-10 md:px-14 md:py-14">

        {/* Portrait */}
        <div className="relative mx-auto flex h-[380px] w-full max-w-[400px] items-end justify-center">
          {/* Peach arch */}
          <div className="absolute bottom-0 left-1/2 h-[270px] w-[230px] -translate-x-1/2 rounded-t-full rounded-b-[65px] bg-[#ffb477]" />

          {/* Portrait image */}
          <Image
            src="/images/nura-cutout-v2.png"
            alt="Arun"
            width={500}
            height={600}
            priority
            sizes="(max-width: 768px) 90vw, 400px"
            className="relative z-10 h-full w-full object-contain object-bottom"
          />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#344054] md:text-4xl">
            Why <span className="text-[#ff853d]">Hire me</span>?
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500 md:mt-6">
            I'm a Computer Science student and technology enthusiast
            who enjoys turning ideas into practical digital solutions.
            I work across development, automation, cybersecurity,
            AI solutions and creative media.
          </p>

          {/* Highlights */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-xl border-l-[3px] border-[#ff853d] bg-white/50 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-4xl font-bold tracking-tight text-[#263449]">
                6<span className="text-[#ff853d]">+</span>
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600">
                Areas of Interest
              </p>
            </div>

            <div className="rounded-xl border-l-[3px] border-[#ff853d] bg-white/50 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-4xl font-bold tracking-tight text-[#263449]">
                3
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600">
                Professional Roles
              </p>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-[#263449] px-8 py-3 font-semibold text-[#263449] transition-all duration-300 hover:-translate-y-1 hover:border-[#263449] hover:bg-[#263449] hover:text-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff853d] focus-visible:ring-offset-4"
          >
            Hire me
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
