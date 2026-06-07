import Header from '@/components/Header'
import Hero from '@/components/Hero'
import FeatureCards from '@/components/FeatureCards'
import ValueProposition from '@/components/ValueProposition'
import HowItWorks from '@/components/HowItWorks'
import Testimonials from '@/components/Testimonials'
import WaitlistForm from '@/components/WaitlistForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-soft-white">
      <Header />
      <Hero />
      <FeatureCards />
      <ValueProposition />
      <HowItWorks />
      <Testimonials />
      <WaitlistForm />
      <Footer />
    </main>
  )
}
