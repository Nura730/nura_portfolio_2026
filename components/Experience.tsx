
const experiences = [
  {
    company: "Tripxplo",
    location: "Tripmilestone Pvt. Ltd.",
    period: "Oct 2025 – Oct 2026",
    role: "Frontend & Digital Marketing Intern",
    description:
      "Worked across frontend development and digital marketing, contributing to digital experiences and online presence.",
  },
  {
    company: "INVODES",
    location: "",
    period: "Jul 2025 – Present",
    role: "Web Developer",
    description:
      "Contributing to web development projects and building practical development experience.",
  },
  {
    company: "TWISMA Business Solutions",
    location: "",
    period: "Sep 2026 – Oct 2026",
    role: "Video Editor",
    description:
      "Worked on video editing and visual content production.",
  },
  {
    company: "Hackathons",
    location: "",
    period: "Project-based",
    role: "Hackathon Participant",
    description:
      "Participated in collaborative hackathon projects, exploring ideas and building technology-driven solutions.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-white px-6 pt-20 pb-10 md:pt-24 md:pb-12"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-center text-3xl font-bold text-[#344054] md:text-4xl">
          My <span className="text-[#ff853d]">Work Experience</span>
        </h2>

        <div className="relative">
          {/* Center timeline */}
          <div className="absolute bottom-8 left-4 top-8 border-l-2 border-dotted border-[#344054]/70 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((item, index) => (
              <div
                key={item.company}
                className="relative grid grid-cols-1 gap-5 pl-12 md:grid-cols-[1fr_80px_1fr] md:gap-5 md:pl-0"
              >
                {/* Left information */}
                <div className="md:text-right">
                  <h3 className="text-xl font-bold text-[#344054]">
                    {item.company}
                  </h3>
                  {item.location && (
                    <p className="text-sm font-medium text-[#344054]">
                      {item.location}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-slate-400">
                    {item.period}
                  </p>
                </div>

                {/* Timeline marker */}
                <div className="absolute left-0 top-1 flex justify-center md:static">
                  <span
                    className={`relative z-10 h-7 w-7 rounded-full border-[3px] border-white ring-2 ring-dashed ring-[#344054] ${
                      index % 2 === 0
                        ? "bg-[#ff853d]"
                        : "bg-[#263449]"
                    }`}
                  />
                </div>

                {/* Right information */}
                <div>
                  <h3 className="text-xl font-bold text-[#344054]">
                    {item.role}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
