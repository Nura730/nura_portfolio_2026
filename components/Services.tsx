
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
      setVisibleCount(window.innerWidth >= 768 ? 3 : 1);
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
    <section id="services" className="bg-white px-4 pb-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[30px] bg-[#151515] px-6 py-12 text-white md:px-10">

        {/* Diagonal background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0px, transparent 35px, #39302b 37px, transparent 42px)",
          }}
        />

        {/* Orange glow */}
        <div className="pointer-events-none absolute -left-16 top-36 h-64 w-64 rounded-full bg-orange-600/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-orange-500/50 blur-3xl" />

        {/* Decorative assets */}
        <Image
          src="/images/services/decoration-center.png"
          alt=""
          width={180}
          height={180}
          className="pointer-events-none absolute left-1/2 top-8 z-0 w-24 -translate-x-1/2 md:w-32"
        />

        <Image
          src="/images/services/decoration-right.png"
          alt=""
          width={300}
          height={300}
          className="pointer-events-none absolute -right-16 bottom-0 z-0 w-48 opacity-90 md:w-72"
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

{/* Carousel */}
<div className="relative z-10 overflow-hidden">
  <div
    className="flex w-[600%] transition-transform duration-500 ease-in-out md:w-[200%]"
    style={{
      transform: `translateX(-${activeIndex * (100 / 6)}%)`,
    }}
  >
    {services.map((service) => (
      <div key={service} className="w-1/6 shrink-0 px-2.5">
        <a
          href="#contact"
          aria-label={`Discuss ${service}`}
          className="group block overflow-hidden rounded-[24px] transition-transform duration-300 hover:-translate-y-2"
        >
          <div className="relative aspect-[831/1024] w-full overflow-hidden rounded-[24px]">
            <Image
              src="/images/services/ui-ux-card.png"
              alt=""
              fill
              sizes="(max-width: 768px) 90vw, 33vw"
              className="object-fill transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {/* Replace the title embedded in the image */}
            <div className="absolute inset-x-0 top-0 flex h-[21%] items-center border-b border-white/40 bg-[#454545] px-5 md:px-8">
              <h3 className="text-lg font-semibold text-white md:text-2xl">
                {service}
              </h3>
            </div>
          </div>
        </a>
      </div>
    ))}
  </div>
</div>


        {/* Carousel indicators */}
        <div className="relative z-10 mt-8 flex justify-center gap-2">
          {Array.from(
            { length: maxIndex + 1 },
            (_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={`Go to service slide ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-8 bg-[#ff853d]"
                    : "w-2 bg-white hover:bg-orange-300"
                }`}
              />
            )
          )}
        </div>

        {/* Slide counter */}
        <p className="relative z-10 mt-4 text-center text-xs text-neutral-400">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(maxIndex + 1).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
