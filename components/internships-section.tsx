import { Briefcase } from "lucide-react"
import { internships } from "@/lib/site-data"

export function InternshipsSection() {
  return (
    <section
      id="internships"
      aria-label="實習作品"
      className="mt-24 scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
        實習作品
      </h2>
      <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
        於微星科技研發系統開發部門實習期間參與的實作專案。
      </p>
      <ul className="flex flex-col gap-4">
        {internships.map((item) => (
          <li
            key={item.title}
            className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <div className="flex items-start gap-3">
              <span
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"
                aria-hidden="true"
              >
                <Briefcase className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-semibold text-foreground text-pretty">
                    {item.title}
                  </h3>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                    {item.role}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <dl className="mt-4 flex flex-col gap-1.5 text-xs">
                  {item.frontend ? (
                    <div className="flex gap-2">
                      <dt className="w-12 shrink-0 font-semibold text-primary">前端</dt>
                      <dd className="text-muted-foreground">{item.frontend}</dd>
                    </div>
                  ) : null}
                  {item.backend ? (
                    <div className="flex gap-2">
                      <dt className="w-12 shrink-0 font-semibold text-primary">後端</dt>
                      <dd className="text-muted-foreground">{item.backend}</dd>
                    </div>
                  ) : null}
                  {item.database ? (
                    <div className="flex gap-2">
                      <dt className="w-12 shrink-0 font-semibold text-primary">資料庫</dt>
                      <dd className="text-muted-foreground">{item.database}</dd>
                    </div>
                  ) : null}
                </dl>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
