import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const resumePdfPath: string | null = null;

const Hero = () => (
  <section id="home" className="scroll-mt-24 px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-36">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_0.85fr] lg:gap-20">
      <div className="animate-fade-in order-2 md:order-1">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">Hariom Kumar</h1>
        <p className="mt-6 max-w-2xl text-xl font-medium leading-relaxed text-primary sm:text-2xl">
          Software Developer | Python, React &amp; Applied Machine Learning
        </p>
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
          I build database-driven web apps and understand how business software works in real use.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="rounded-full px-7">
            <a href="#projects">
              View My Work
              <ArrowDown className="ml-2 h-4 w-4" />
            </a>
          </Button>
          {resumePdfPath ? (
            <Button asChild variant="outline" size="lg" className="rounded-full px-7">
              <a href={resumePdfPath} download="Hariom_Kumar_Resume.pdf">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          ) : (
            <Button variant="outline" size="lg" className="rounded-full px-7" disabled>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          )}
        </div>
      </div>
      <div className="order-1 mx-auto w-full max-w-sm animate-fade-in md:order-2 md:max-w-none">
        <div className="relative mx-auto aspect-square max-w-[25rem] rounded-[2rem] border border-border bg-card p-3 shadow-2xl shadow-primary/10">
          <img
            src="/lovable-uploads/aafc0657-a90e-41c0-802e-f5ea91b31bfc.png"
            alt="Hariom Kumar"
            className="h-full w-full rounded-[1.5rem] object-cover"
          />
          <div className="pointer-events-none absolute -bottom-4 -left-4 h-24 w-24 rounded-full border border-primary/30 bg-primary/10 blur-2xl" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;