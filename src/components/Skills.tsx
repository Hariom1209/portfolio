import { Badge } from "@/components/ui/badge";

const skillGroups = [
  { title: "Languages", skills: ["Python", "JavaScript", "SQL"] },
  { title: "Frontend", skills: ["HTML", "CSS", "React.js"] },
  { title: "Backend", skills: ["Django", "Flask", "FastAPI", "REST API basics"] },
  { title: "Databases", skills: ["MySQL", "SQLite"] },
  { title: "AI/ML", skills: ["Machine Learning basics", "NLP (TF-IDF)", "scikit-learn", "pandas", "NumPy", "Prompt Engineering"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Postman", "Pytest"] },
  { title: "Support", skills: ["Application support", "CRM", "Troubleshooting", "Debugging", "LAN/WAN", "TCP/IP", "DNS", "DHCP", "Windows", "Basic Linux"] },
];

const Skills = () => (
  <section id="skills" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
    <div className="mx-auto max-w-6xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Skills</p>
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">Skills</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article key={group.title} className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <h3 className="mb-5 text-lg font-semibold">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="rounded-full px-3 py-1 font-normal">
                  {skill}
                </Badge>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;