import Navbar from '@/components/navbar'
import Overview from '@/components/overview'
import SocialLinks from '@/components/social-links'
import About from '@/components/about'
import Experience from '@/components/experience'
import Projects from '@/components/projects'
import Footer from '@/components/footer'
import { Hero } from '@/components/sections/Hero'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <Hero />
      <main className="flex flex-col gap-10 px-10 pb-10">
        <Overview />
        <SocialLinks />
        <About />
        <Experience />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
