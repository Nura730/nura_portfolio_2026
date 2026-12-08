
const experiments = [
  {
    number: "01",
    title: "AI Gesture Controller",
    description:
      "A Python and machine learning project that explores controlling computer interactions through hand gestures.",
    category: "Machine Learning",
    status: "Built",
    statusStyle: "bg-emerald-100 text-emerald-700",
    icon: "✋",
  },
  {
    number: "02",
    title: "Machan Hub Expense",
    description:
      "An expense tracking experiment designed to help roommates manage and split shared living costs.",
    category: "Expense Management",
    status: "Experiment",
    statusStyle: "bg-blue-100 text-blue-700",
    icon: "₹",
  },
  {
    number: "03",
    title: "TicketX",
    description:
      "A ticket-booking platform currently being developed to simplify event and ticket management.",
    category: "Web Development",
    status: "In Development",
    statusStyle: "bg-amber-100 text-amber-700",
    icon: "🎟",
  },
  {
    number: "04",
    title: "ParkShare",
    description:
      "An idea for connecting people who need parking with property owners who have unused parking spaces.",
    category: "Startup Concept",
    status: "Concept",
    statusStyle: "bg-purple-100 text-purple-700",
    icon: "🅿",
  },
];

export default function MoreProjects() {
  return (
    <section
      id="experiments"
      className="bg-white px-4 py-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#ff853d]">
            Beyond the portfolio
          </p>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold text-[#354052] md:text-4xl">
                More Builds &
                <span className="text-[#ff853d]"> Experiments</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#8794a8]">
                A collection of experiments, ongoing projects, and ideas
                that reflect my curiosity and continuous learning.
              </p>
            </div>

            <span className="text-sm font-medium text-[#8794a8]">
              04 Projects
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2">

          {experiments.map((project) => (
            <article
              key={project.number}
              className="group relative overflow-hidden rounded-2xl border border-[#eceef1] bg-[#fafafa] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-white hover:shadow-xl hover:shadow-orange-100/50 md:p-8"
            >
              {/* Top row */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-widest text-[#ff853d]">
                  {project.number}
                </span>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${project.statusStyle}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Icon */}
              <div className="mt-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0e6] text-2xl text-[#ff853d] transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                {project.icon}
              </div>

              {/* Details */}
              <h3 className="mt-6 text-xl font-bold text-[#354052] transition group-hover:text-[#ff853d]">
                {project.title}
              </h3>

              <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#8794a8]">
                {project.description}
              </p>

              {/* Category */}
              <div className="mt-6 border-t border-[#eceef1] pt-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#a0a8b5]">
                  {project.category}
                </span>
              </div>

              {/* Decorative circle */}
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-orange-50 opacity-0 transition duration-500 group-hover:opacity-100" />
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
