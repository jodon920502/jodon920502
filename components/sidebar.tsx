"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { profile, socials, navItems } from "@/lib/site-data"
import { SocialIcon } from "@/components/social-icon"

export function Sidebar() {
  const [active, setActive] = useState(navItems[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )

    for (const item of navItems) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const handleClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-primary text-balance sm:text-5xl">
          {profile.name}
        </h1>
        <h2 className="mt-3 text-lg font-medium text-foreground sm:text-xl">
          {profile.title}
        </h2>
        <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
          {profile.tagline}
        </p>

        {/* Desktop nav */}
        <nav className="mt-16 hidden lg:block" aria-label="頁面導覽">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleClick(item.id)}
                    className="group flex items-center gap-4 py-1"
                  >
                    <span
                      className={cn(
                        "h-px bg-muted-foreground/40 transition-all duration-300 group-hover:w-16 group-hover:bg-foreground",
                        isActive ? "w-16 bg-primary" : "w-8",
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-semibold uppercase tracking-widest transition-colors duration-300 group-hover:text-foreground",
                        isActive ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <ul className="mt-8 flex items-center gap-5 lg:mt-0" aria-label="社群連結">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="block text-muted-foreground transition-colors hover:text-primary"
              aria-label={s.label}
            >
              <SocialIcon name={s.icon} className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
