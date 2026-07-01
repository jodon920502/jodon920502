import { profile, skillGroups } from "@/lib/site-data"

export function AboutSection() {
  return (
    <>
      <section
        id="about"
        aria-label="關於我"
        className="scroll-mt-16 lg:scroll-mt-24"
      >
        <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary lg:sr-only">
          關於我
        </h2>
        <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
          {profile.intro.map((paragraph, i) => (
            <p key={i} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section
        id="skills"
        aria-label="技能"
        className="mt-24 scroll-mt-16 lg:scroll-mt-24"
      >
        <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-primary">
          技能
        </h2>
        <div className="flex flex-col gap-8">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 text-base font-semibold text-foreground">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
