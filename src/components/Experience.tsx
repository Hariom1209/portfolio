import { CalendarDays } from "lucide-react";

const experiences = [
  {
    title: "Support Executive",
    company: "Brainvibs Technologies Pvt. Ltd. (Veblika)",
    period: "Present",
    details: [
      "SaaS product demos and client onboarding",
      "CRM management and software configuration",
      "Troubleshooting application issues",
      "Support for CRM, HRMS and ATS modules",
      "WhatsApp integrations and workflow automation support",
      "Collaboration with product teams; building understanding of application workflows, databases and API integrations",
    ],
  },
  {
    title: "IT Engineer",
    company: "ARK Group",
    period: "07/2026",
    details: [
      "Software installation, troubleshooting and production system support",
    ],
  },
  {
    title: "Support Engineer",
    company: "GS Tech Software Systems",
    period: "09/2025 - 07/2026",
    details: ["L1/L2 network support and ticket resolution"],
  },
  {
    title: "Python Full Stack Internship and Training",
    company: "QSpiders",
    period: "02/2025 - 08/2025",
    details: [],
  },
  {
    title: "Web Development Intern",
    company: "OCTANET",
    period: "10/2024 - 02/2025",
    details: ["Responsive web pages with HTML, CSS and JavaScript"],
  },
];

const Experience = () => (
  <section id="experience" className="scroll-mt-24 border-y border-border bg-card/40 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
    <div className="mx-auto max-w-5xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Experience</p>
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
      <ol className="relative space-y-5 before:absolute before:bottom-8 before:left-[0.7rem] before:top-8 before:w-px before:bg-border">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.title}`} className="relative pl-10">
            <span className="absolute left-0 top-7 h-6 w-6 rounded-full border-[6px] border-primary bg-background" />
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{experience.title}</h3>
                  <p className="mt-1 text-muted-foreground">{experience.company}</p>
                </div>
                <div className="inline-flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  <span>{experience.period}</span>
                </div>
              </div>
              {experience.details.length > 0 && (
                <ul className="mt-6 space-y-3">
                  {experience.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-sm leading-6 text-muted-foreground sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;