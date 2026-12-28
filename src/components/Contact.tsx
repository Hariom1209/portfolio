import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SubmitState = "idle" | "sending" | "success" | "error";

const Contact = () => {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const encodedData = new URLSearchParams();
    formData.forEach((value, key) => {
      if (typeof value === "string") encodedData.append(key, value);
    });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodedData.toString(),
      });

      if (!response.ok) throw new Error("Contact form submission failed");
      form.reset();
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border bg-card/40 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let's Build Something Together</h2>
          <div className="mt-8 space-y-5">
            <a href="mailto:mishrahariom1209@gmail.com" className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary">
              <Mail className="h-5 w-5 text-primary" />
              <span>mishrahariom1209@gmail.com</span>
            </a>
            <a href="https://linkedin.com/in/hariom-kumar18" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
              <span>linkedin.com/in/hariom-kumar18</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <form
          name="portfolio-contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <input type="hidden" name="form-name" value="portfolio-contact" />
          <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <Label htmlFor="contact-bot-field">Leave this field empty</Label>
            <Input id="contact-bot-field" name="bot-field" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" name="name" autoComplete="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <Button type="submit" className="w-full rounded-full" disabled={submitState === "sending"}>
              {submitState === "sending" ? "Sending..." : "Send Message"}
            </Button>
            <p aria-live="polite" role="status" className="min-h-5 text-sm text-muted-foreground">
              {submitState === "success" && "Message sent."}
              {submitState === "error" && "Message could not be sent. Please try again."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;