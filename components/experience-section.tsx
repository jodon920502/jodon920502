import { ArrowUpRight } from "lucide-react"
import { experiences } from "@/lib/site-data"

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="經歷"
      className="mt-24 scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-primary">
        經歷
      </h2>
      <ol className="flex flex-col gap-4">
        {experiences.map((exp) => (
          <li key={exp.company}>
            <a
              href={exp.companyUrl}
              className="group grid gap-2 rounded-lg p-4 transition-colors hover:bg-card sm:grid-cols-[8rem_1fr] sm:gap-6"
            >
              <span className="pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {exp.period}
              </span>
              <div>
                <h3 className="font-semibold text-foreground">
                  <span className="inline-flex items-center gap-1 transition-colors group-hover:text-primary">
                    {exp.role} · {exp.company}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
