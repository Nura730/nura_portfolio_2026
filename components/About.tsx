
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[30px] bg-[#f0f2f6] px-8 py-12 md:grid-cols-2 md:px-14 md:py-14">

        {/* Portrait */}
        <div className="relative mx-auto flex h-[380px] w-full max-w-[400px] items-end justify-center">
  <div className="absolute bottom-0 h-[250px] w-[210px] rounded-t-full rounded-b-[65px] bg-[#ffb477]" />

          <Image
            src="/images/nura-cutout-v2.png"
            alt="Nura"
            width={500}
            height={600}
            className="relative z-10 h-full w-full object-contain object-bottom"
          />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h2 className="text-3xl font-bold leading-tight text-[#344054] md:text-4xl">
            Why <span className="text-[#ff853d]">Hire me</span>?
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-6 text-slate-400">
            I'm a Computer Science student and technology enthusiast
            who enjoys turning ideas into practical digital solutions.
            I work across development, automation, cybersecurity,
            AI solutions and creative media.
          </p>

          {/* Highlights */}
          <div className="mt-7 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-3xl font-bold text-[#263449]">6+</h3>
              <p className="mt-1 text-sm text-slate-500">
                Areas of Interest
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#263449]">3</h3>
              <p className="mt-1 text-sm text-slate-500">
                Professional Roles
              </p>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-xl border border-[#263449] px-8 py-3 font-semibold text-[#171717] transition hover:bg-[#263449] hover:text-white"
          >
            Hire me
          </a>
        </div>
      </div>
    </section>
  );
}
