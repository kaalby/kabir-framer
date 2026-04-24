import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ImageMarquee from './components/ImageMarquee'
import Features from './components/Features'
import ScaleSection from './components/ScaleSection'
import Testimonials from './components/Testimonials'
import Experts from './components/Experts'
import Marketplace from './components/Marketplace'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ImageMarquee />
        <Features />
        <ScaleSection />
        <Testimonials />
        <Experts />
        <Marketplace />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default App
