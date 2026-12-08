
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
      className="overflow-hidden bg-[#ff853d] py-3"
    >
      <div className="ticker-track flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1}
          >
            {skills.map((skill, index) => (
              <span
                key={`${copy}-${skill}`}
                className="flex items-center whitespace-nowrap bg-white px-5 py-2 text-lg font-medium text-[#171717] md:text-2xl"
              >
                {skill}
                <span className="ml-5 font-bold text-[#ff853d]">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
