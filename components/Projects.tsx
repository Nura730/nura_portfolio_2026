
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
    title: "NURA — Food Delivery",
    description:
      "A food delivery platform bringing South Indian cuisine to customers through a simple online experience.",
    image: "/images/projects/nura-food.png",
    tags: ["Web Development", "Food Tech"],
    link: "https://nura-food-delivery.vercel.app/",
  },
  {
    title: "FIRO — Shared Expenses",
    description:
      "A platform for roommates to manage shared expenses and organize their living costs.",
    image: "/images/projects/firo.png",
    tags: ["Full Stack", "Expense Management"],
    link: "https://firo-two.vercel.app/home",
  },
  {
    title: "ForgeAI",
    description:
      "An AI-assisted product builder that transforms ideas into architectures, roadmaps and development plans.",
    image: "/images/projects/forgeai.png",
    tags: ["AI", "Product Development"],
    link: "https://forge-ai-gold.vercel.app/",
  },
  {
    title: "Neerwatch",
    description:
      "A water observation and early-warning platform with monitoring dashboards.",
    image: "/images/projects/neerwatch.png",
    tags: ["Dashboard", "Monitoring"],
    link: "https://neerwatch.vercel.app/dashboard",
  },
  {
    title: "MediOrchestra",
    description:
      "A hospital operations platform designed to organize workflows and operational information.",
    image: "/images/projects/mediorchestra.png",
    tags: ["Healthcare", "Management System"],
    link: "https://hospital-orchestrator-phi.vercel.app/admin/dashboard",
  },
  {
    title: "MediStock",
    description:
      "A medicine discovery platform showing stock availability across government pharmacy facilities.",
    image: "/images/projects/medistock.png",
    tags: ["Healthcare", "Public Service"],
    link: "https://medistock-rzvf-gayep2jzj-nuras-projects-d28df836.vercel.app/",
  },
  {
    title: "Everest Textile Mills",
    description:
      "A textile mill management platform covering factory operations and business workflows.",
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

  // Calculate the number of carousel pages based on screen width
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

    return () => {
      window.removeEventListener("resize", updatePages);
    };
  }, []);

  // Update active pagination dot while scrolling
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

  // Previous and next navigation
  const moveSlide = (direction: number) => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  // Navigate directly to a selected page
  const goToSlide = (index: number) => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollTo({
      left: index * slider.clientWidth,
      behavior: "smooth",
    });
  };

  // Start mouse dragging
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

  // Move carousel while dragging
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

  // Stop dragging
  const handlePointerUp = () => {
    isDragging.current = false;
  };

  // Prevent accidental project clicks after dragging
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
      className="bg-white px-4 py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="text-3xl font-bold leading-tight text-[#354052] md:text-4xl">
            Let's have a look at
            <br />
            my{" "}
            <span className="text-[#ff853d]">
              Portfolio
            </span>
          </h2>

          <a
            href="#contact"
            className="rounded-full bg-[#ff853d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ed7028] hover:shadow-lg hover:shadow-orange-200"
          >
            See All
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
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth cursor-grab active:cursor-grabbing pb-3 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                className="group relative block aspect-video overflow-hidden rounded-2xl bg-[#f1f1f1]"
                onDragStart={(e) => e.preventDefault()}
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

                <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ff853d] text-2xl text-white shadow-lg transition duration-300 group-hover:rotate-45 group-hover:scale-110">
                  ↗
                </span>
              </a>

              {/* Project Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f1f2f4] px-4 py-2 text-xs text-[#354052] transition hover:bg-orange-100 hover:text-orange-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Details */}
              <div className="mt-5">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-xl font-bold text-[#354052] transition hover:text-[#ff853d]"
                >
                  {project.title}

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff853d] text-white transition group-hover:rotate-45">
                    ↗
                  </span>
                </a>

                <p className="mt-3 max-w-xl text-sm leading-6 text-[#8794a8]">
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-xl transition hover:border-orange-400 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-30"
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-xl transition hover:border-orange-400 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>

        {/* Page Counter */}
        <p className="mt-3 text-center text-xs text-neutral-400">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(pageCount).padStart(2, "0")}
        </p>

      </div>
    </section>
  );
}
