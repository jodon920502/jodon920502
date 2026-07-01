import { MapPin } from "lucide-react"
import { profile } from "@/lib/site-data"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="聯絡方式"
      className="mt-24 scroll-mt-16 pb-16 lg:scroll-mt-24"
    >
      <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">
        聯絡
      </h2>
      <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
        目前開放合作與工作機會。如果你有想聊的專案，或只是想打聲招呼，都歡迎寫信給我，我會盡快回覆。
      </p>
      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="h-4 w-4" aria-hidden="true" />
        <span>{profile.location}</span>
      </div>
      <Button
        className="mt-6"
        nativeButton={false}
        render={<a href={`mailto:${profile.email}`} />}
      >
        寄信給我
      </Button>
    </section>
  )
}
