
const skills = [
  "UI/UX Design",
  "App Design",
  "Dashboard",
  "Wireframe",
  "Web Development",
  "AI Automation",
  "Frontend Development",
  "Creative Technology",
];

export default function SkillsTicker() {
  return (
    <section
      aria-label="Skills and specialties"
      className="overflow-hidden border-y border-[#ff853d] bg-[#ff853d] py-3 md:py-4"
    >
      <div className="ticker-track flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1}
          >
            {skills.map((skill) => (
              <div
                key={`${copy}-${skill}`}
                className="flex shrink-0 items-center gap-5 bg-white px-4 py-2.5 sm:gap-7 sm:px-6 md:px-8"
              >
                <span className="whitespace-nowrap text-base font-semibold tracking-wide text-[#171717] sm:text-lg md:text-2xl">
                  {skill}
                </span>

                <span
                  aria-hidden="true"
                  className="text-xl font-bold text-[#ff853d] sm:text-2xl"
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
