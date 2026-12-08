
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const services = [
  {
    title: "UI/UX Design",
    image: "/images/services/ui-ux.png",
  },
  {
    title: "Web Development",
    image: "/images/services/web-development.png",
  },
  {
    title: "Automation",
    image: "/images/services/automation.png",
  },
  {
    title: "Cybersecurity",
    image: "/images/services/cybersecurity.png",
  },
  {
    title: "AI Solutions",
    image: "/images/services/ai-solutions.png",
  },
  {
    title: "Video Editing",
    image: "/images/services/video-editing.png",
  },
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

        {/* Orange glow */}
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

        {/* Service Cards Carousel */}
        <div className="relative z-10 overflow-hidden">
          <div
            className="flex w-[600%] will-change-transform md:w-[200%]"
            style={{
              transform: `translateX(-${activeIndex * (100 / 6)}%)`,
              transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {services.map((service) => (
              <div
                key={service.title}
                className="w-1/6 shrink-0 px-2.5"
              >
                <article className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#454545] shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-white/25">

                  {/* Card title header */}
                  <div className="flex h-[88px] items-center border-b-[3px] border-white/30 px-6 md:px-8">
                    <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#ffb477] md:text-2xl">
                      {service.title}
                    </h3>
                  </div>

                  {/* Generated service image */}
                  <div className="relative h-[310px] overflow-hidden bg-[#454545] md:h-[350px]">
                    <Image
                      src={service.image}
                      alt={`${service.title} service`}
                      fill
                      sizes="(max-width: 767px) 90vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Bottom image shading */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  </div>

                  {/* Curved arrow button cutout */}
                  <div className="absolute bottom-0 right-0 rounded-tl-[48px] bg-[#151515] p-2">
                    <a
                      href="#contact"
                      aria-label={`Discuss ${service.title}`}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-[#17283e] text-5xl font-light text-white transition-all duration-300 group-hover:bg-[#ff853d] group-hover:rotate-45 md:h-24 md:w-24"
                    >
                      ↗
                    </a>
                  </div>

                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="relative z-10 mt-8 flex items-center justify-center gap-5">

          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous services"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xl text-white transition hover:border-[#ff853d] hover:bg-[#ff853d] disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>

          {/* Indicators */}
          <div className="flex items-center justify-center gap-2">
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

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === maxIndex}
            aria-label="Next services"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xl text-white transition hover:border-[#ff853d] hover:bg-[#ff853d] disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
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
