
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const services = [
  "UI/UX Design",
  "Web Development",
  "Automation",
  "Cybersecurity",
  "AI Solutions",
  "Video Editing",
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisibleCount = () => {
      const nextCount = window.innerWidth >= 768 ? 3 : 1;

      setVisibleCount(nextCount);
      setActiveIndex((current) =>
        Math.min(current, services.length - nextCount)
      );
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = services.length - visibleCount;

  const goTo = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(index, maxIndex)));
  };

  return (
    <section id="services" className="scroll-mt-28 bg-white px-4 pb-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[30px] bg-[#151515] px-5 py-10 text-white md:px-10 md:py-12">

        {/* Diagonal background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0px, transparent 35px, #39302b 37px, transparent 42px)",
          }}
        />

        {/* Softer orange glow */}
        <div className="pointer-events-none absolute -left-20 top-40 h-64 w-64 rounded-full bg-orange-600/35 blur-[90px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange-500/25 blur-[100px]" />

        {/* Center decoration */}
        <Image
          src="/images/services/decoration-center.png"
          alt=""
          width={180}
          height={180}
          className="pointer-events-none absolute left-1/2 top-[180px] z-0 w-20 -translate-x-1/2 opacity-80 md:top-8 md:w-32 md:opacity-100"
        />

        {/* Right decoration */}
        <Image
          src="/images/services/decoration-right.png"
          alt=""
          width={300}
          height={300}
          className="pointer-events-none absolute -right-16 bottom-0 z-0 w-40 opacity-80 md:w-72 md:opacity-90"
        />

        {/* Heading */}
        <div className="relative z-10 mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <h2 className="text-3xl font-bold">
            My <span className="text-[#ff853d]">Services</span>
          </h2>

          <p className="max-w-sm text-sm leading-6 text-neutral-300">
            I turn ideas into useful digital experiences through
            thoughtful design, development and technology.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative z-10 overflow-hidden">
          <div
            className="flex w-[600%] will-change-transform md:w-[200%]"
            style={{
              transform: `translateX(-${activeIndex * (100 / 6)}%)`,
              transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {services.map((service) => (
              <div key={service} className="w-1/6 shrink-0 px-2.5">
                <a
                  href="#contact"
                  aria-label={`Discuss ${service}`}
                  className="group relative block overflow-hidden rounded-[24px] border border-white/10 bg-[#454545] shadow-[0_12px_30px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-orange-300/50 hover:shadow-[0_22px_45px_rgba(255,133,61,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff853d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#151515]"
                >
                  <div className="relative aspect-[831/1024] w-full overflow-hidden rounded-[24px]">
                    <Image
                      src="/images/services/ui-ux-card.png"
                      alt=""
                      fill
                      sizes="(max-width: 767px) 90vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />

                    {/* Card title */}
                    <div className="absolute inset-x-0 top-0 flex h-[21%] items-center border-b border-white/30 bg-[#454545] px-5 transition-colors duration-300 group-hover:bg-[#505050] md:px-8">
                      <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#ffb477] md:text-2xl">
                        {service}
                      </h3>
                    </div>

                    {/* Subtle hover overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-orange-500/10 via-transparent to-white/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="relative z-10 mt-8 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to service slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-9 bg-[#ff853d]"
                  : "w-2.5 bg-white/70 hover:bg-[#ffb477]"
              }`}
            />
          ))}
        </div>

        {/* Slide counter */}
        <p className="relative z-10 mt-4 text-center text-xs tracking-wider text-neutral-400">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(maxIndex + 1).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
