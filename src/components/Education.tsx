const certifications = [
  "Training and Development (NPTEL)",
  "Database Programming with SQL (Oracle)",
  "Cloud Foundations (AWS Academy)",
  "Introduction to Cybersecurity (Cisco)",
  "Python for Data Science (IBM)",
];

const Education = () => (
  <section id="education" className="scroll-mt-24 border-y border-border bg-card/40 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
    <div className="mx-auto max-w-6xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Education</p>
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">Education and Certifications</h2>
      <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr]">
        <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">BCA</h3>
          <p className="mt-3 text-muted-foreground">Galgotias University</p>
          <p className="mt-1 text-muted-foreground">2022-2025</p>
          <p className="mt-5 text-sm text-muted-foreground">CGPA <span className="font-semibold text-foreground">7.6</span></p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">Certifications</h3>
          <ul className="mt-5 space-y-4">
            {certifications.map((certification) => (
              <li key={certification} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{certification}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  </section>
);

export default Education;