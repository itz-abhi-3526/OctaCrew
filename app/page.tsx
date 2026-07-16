import Header from '@/components/header'
import Hero from '@/components/hero'
import TeamGrid from '@/components/team-grid'

import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TeamGrid />
      <Footer />
    </main>
  )
}
