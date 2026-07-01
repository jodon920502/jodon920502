import { Sidebar } from "@/components/sidebar"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { InternshipsSection } from "@/components/internships-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:py-0">
      <Sidebar />
      <div className="mt-16 lg:mt-0 lg:w-1/2 lg:py-24">
        <AboutSection />
        <ExperienceSection />
        <InternshipsSection />
        <CertificationsSection />
        <ProjectsSection />
        <ContactSection />
        <footer className="mt-16 text-sm text-muted-foreground">
          <p className="text-pretty">
            使用 Next.js 與 Tailwind CSS 打造，部署於 Vercel。
          </p>
        </footer>
      </div>
    </main>
  )
}
