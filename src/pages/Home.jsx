import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import LogoSlider from "../components/LogoSlider"
import Flowcharts from "../components/Flowcharts"
import Metrics from "../components/Metrics"
import Testimonials from "../components/Testimonials"
import FAQ from "../components/FAQ"
import FinalCTA from "../components/FinalCTA"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <div id="home">
      <Navbar />
      <Hero />
      <Flowcharts />
      <Metrics />
      <LogoSlider />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  )
}
