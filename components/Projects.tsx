
"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type MouseEvent,
} from "react";

const projects = [
  {
    title: "NURA — Food Delivery Platform",
    description:
      "A food delivery experience designed to connect customers with South Indian cuisine through a simple and convenient online platform.",
    image: "/images/projects/nura-food.png",
    tags: ["Web Development", "Food Tech"],
    link: "https://nura-food-delivery.vercel.app/",
  },
  {
    title: "FIRO — Shared Expense Management",
    description:
      "A shared expense management platform that helps roommates organize household costs and keep track of their shared spending.",
    image: "/images/projects/firo.png",
    tags: ["Full Stack", "Expense Management"],
    link: "https://firo-two.vercel.app/home",
  },
  {
    title: "ForgeAI — AI Product Builder",
    description:
      "An AI-assisted product planning tool that turns early-stage ideas into structured architectures, development roadmaps and actionable plans.",
    image: "/images/projects/forgeai.png",
    tags: ["AI", "Product Development"],
    link: "https://forge-ai-gold.vercel.app/",
  },
  {
    title: "Neerwatch — Water Monitoring Dashboard",
    description:
      "A water monitoring and early-warning platform that presents observation data through a centralized dashboard.",
    image: "/images/projects/neerwatch.png",
    tags: ["Dashboard", "Monitoring"],
    link: "https://neerwatch.vercel.app/dashboard",
  },
  {
    title: "MediOrchestra — Hospital Operations Platform",
    description:
      "A hospital operations platform built to organize workflows and bring important operational information into one system.",
    image: "/images/projects/mediorchestra.png",
    tags: ["Healthcare", "Management System"],
    link: "https://hospital-orchestrator-phi.vercel.app/admin/dashboard",
  },
  {
    title: "MediStock — Medicine Availability Platform",
    description:
      "A medicine discovery platform that helps users view stock availability across government pharmacy facilities.",
    image: "/images/projects/medistock.png",
    tags: ["Healthcare", "Public Service"],
    link: "https://medistock-rzvf-gayep2jzj-nuras-projects-d28df836.vercel.app/",
  },
  {
    title: "Everest Textile Mills — Textile Management Platform",
    description:
      "A textile mill management application designed to support factory operations and organize business workflows.",
    image: "/images/projects/everest.png",
    tags: ["Web Application", "Operations"],
    link: "https://everest-textile-mills.vercel.app/dashboard",
  },
];

export default function Projects() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);
  const hasDragged = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(4);

  useEffect(() => {
    const updatePages = () => {
      const isDesktop = window.innerWidth >= 768;

      setPageCount(
        isDesktop
          ? Math.ceil(projects.length / 2)
          : projects.length
      );

      setActiveIndex(0);
      sliderRef.current?.scrollTo({ left: 0 });
    };

    updatePages();
    window.addEventListener("resize", updatePages);

    return () => window.removeEventListener("resize", updatePages);
  }, []);

  const updateActive = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const index = Math.round(
      slider.scrollLeft / slider.clientWidth
    );

    setActiveIndex(
      Math.max(0, Math.min(index, pageCount - 1))
    );
  };

  const moveSlide = (direction: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  const goToSlide = (index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollTo({
      left: index * slider.clientWidth,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (
    e: PointerEvent<HTMLDivElement>
  ) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.clientX;
    startScrollLeft.current = e.currentTarget.scrollLeft;

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    e: PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging.current) return;

    const distance = e.clientX - startX.current;

    if (Math.abs(distance) > 5) {
      hasDragged.current = true;
    }

    if (hasDragged.current) {
      e.currentTarget.scrollLeft =
        startScrollLeft.current - distance;
    }
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const handleClickCapture = (
    e: MouseEvent<HTMLDivElement>
  ) => {
    if (hasDragged.current) {
      e.preventDefault();
      e.stopPropagation();
      hasDragged.current = false;
    }
  };

  return (
    <section
      id="projects"
      className="scroll-mt-28 bg-white px-4 pt-20 pb-16 md:pt-24 md:pb-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 flex items-center justify-between gap-4 sm:mb-12">
          <h2 className="max-w-[75%] text-2xl font-bold leading-tight tracking-tight text-[#354052] sm:text-3xl md:max-w-none md:text-4xl">
            Let's have a look at
            <br />
            my{" "}
            <span className="text-[#ff853d]">
              Portfolio
            </span>
          </h2>

          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-[#ff853d] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#ed7028] hover:shadow-lg hover:shadow-orange-200 sm:px-7"
          >
            See All <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Projects Carousel */}
        <div
          ref={sliderRef}
          onScroll={updateActive}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
          onClickCapture={handleClickCapture}
          className="flex cursor-grab select-none snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <article
              key={project.title}
              className="w-full shrink-0 snap-start md:w-[calc(50%-12px)]"
            >
              {/* Project Image */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="group relative block aspect-video overflow-hidden rounded-2xl bg-[#f1f1f1] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-300/50"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} website preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  draggable={false}
                  className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    objectPosition: "center bottom",
                  }}
                />

                <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#ff853d] text-2xl text-white shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:scale-110 group-hover:bg-[#263449] sm:h-12 sm:w-12">
                  ↗
                </span>

                <span className="absolute inset-0 bg-gradient-to-t from-[#171717]/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </a>

              {/* Project Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-[#f7f8fa] px-3.5 py-2 text-xs font-medium text-[#354052] transition-colors duration-300 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Details */}
              <div className="mt-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex max-w-full items-center gap-2 text-lg font-bold leading-snug text-[#354052] transition-colors duration-300 hover:text-[#ff853d] sm:text-xl"
                >
                  <span>{project.title}</span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff853d] text-sm text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#263449]">
                    ↗
                  </span>
                </a>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[#8794a8]">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Controls */}
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            onClick={() => moveSlide(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>

          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {Array.from(
              { length: pageCount },
              (_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to project page ${index + 1}`}
                  aria-current={
                    activeIndex === index ? "true" : undefined
                  }
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-8 bg-[#ff853d]"
                      : "w-2 bg-[#dfe2e7] hover:bg-orange-300"
                  }`}
                />
              )
            )}
          </div>

          <button
            onClick={() => moveSlide(1)}
            disabled={activeIndex >= pageCount - 1}
            aria-label="Next projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>

        {/* Page Counter */}
        <p className="mt-3 text-center text-xs font-medium tracking-wider text-neutral-400">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(pageCount).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
