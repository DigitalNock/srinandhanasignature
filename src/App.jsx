import useSmoothScroll from './hooks/useSmoothScroll'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Amenities from './components/Amenities'
import MasterPlan from './components/MasterPlan'
import FloorPlans from './components/FloorPlans'
import Specifications from './components/Specifications'
import Location from './components/Location'
import Gallery from './components/Gallery'
import Enquiry, { EnquiryModal } from './components/Enquiry'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <Amenities />
        <MasterPlan />
        <FloorPlans />
        <Specifications />
        <Location />
        <Gallery />
        <Enquiry />
      </main>
      <Footer />
      <FloatingActions />
      <EnquiryModal />
    </>
  )
}
