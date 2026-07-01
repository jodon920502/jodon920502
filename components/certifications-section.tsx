import { Award } from "lucide-react"
import { certifications } from "@/lib/site-data"

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-label="證照"
      className="mt-24 scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-primary">
        證照
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
          >
            <span
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"
              aria-hidden="true"
            >
              <Award className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-snug text-foreground text-pretty">
                {cert.name}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {cert.issuer}
              </p>
              <span className="mt-2 inline-block rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {cert.category}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
