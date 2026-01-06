import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import BestSellers from './components/BestSellers'
import SameDayDelivery from './components/SameDayDelivery'
import CustomArrangements from './components/CustomArrangements'
import AddOns from './components/AddOns'
import Subscription from './components/Subscription'
import Corporate from './components/Corporate'
import FreshnessGuarantee from './components/FreshnessGuarantee'
import Testimonials from './components/Testimonials'
import FlowerCare from './components/FlowerCare'
import OrderCTA from './components/OrderCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <BestSellers />
        <SameDayDelivery />
        <CustomArrangements />
        <AddOns />
        <Subscription />
        <Corporate />
        <FreshnessGuarantee />
        <Testimonials />
        <FlowerCare />
        <OrderCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
