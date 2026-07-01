import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/site-data"

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="作品"
      className="mt-24 scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-primary">
        作品
      </h2>
      <ul className="flex flex-col gap-4">
        {projects.map((project) => (
          <li key={project.title}>
            <a
              href={project.href}
              className={`group grid gap-4 rounded-lg p-4 transition-colors hover:bg-card sm:gap-6 ${
                project.image ? "sm:grid-cols-[10rem_1fr]" : ""
              }`}
            >
              {project.image ? (
                <div className="overflow-hidden rounded-md border border-border">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} 專案畫面`}
                    width={320}
                    height={200}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : null}
              <div>
                <h3 className="font-semibold text-foreground">
                  <span className="inline-flex items-center gap-1 transition-colors group-hover:text-primary">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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
      </ul>
    </section>
  )
}
