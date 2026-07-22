import { Header } from '@/components/landing/Header'
import { Hero } from '@/components/landing/Hero'
import { CurriculumSection } from '@/components/landing/CurriculumSection'
import { Benefits } from '@/components/landing/Benefits'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { CTASection } from '@/components/landing/CTASection'
import { Footer } from '@/components/landing/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-slate-900 selection:bg-indigo-500 selection:text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <CurriculumSection />
        <Benefits />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
