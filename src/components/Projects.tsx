import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Email Spam Detection",
    technologies: ["Python", "scikit-learn", "Naive Bayes", "Logistic Regression", "Flask", "MySQL"],
  },
  {
    title: "Student Marks Prediction",
    description: "Linear Regression model that predicts marks from study hours",
    technologies: ["Linear Regression"],
  },
  {
    title: "Library Management System",
    description: "Python, Flask, SQLite; login, book issue/return, fine calculation, reports",
    technologies: ["Python", "Flask", "SQLite"],
  },
  {
    title: "Rubik's Cube Solver",
    description: "HTML, CSS, JavaScript; step-by-step solution",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

const Projects = () => (
  <section id="projects" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
    <div className="mx-auto max-w-6xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Projects</p>
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">Projects</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-8">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            {project.description && (
              <p className="mt-3 leading-7 text-muted-foreground">{project.description}</p>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <Badge key={technology} variant="secondary" className="rounded-full px-3 py-1 font-normal">
                  {technology}
                </Badge>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;