import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import Categories from './components/Categories'
import BestSellers from './components/BestSellers'
import BrandShowcase from './components/BrandShowcase'
import WhyChooseUs from './components/WhyChooseUs'
import SaleProducts from './components/SaleProducts'
import Footer from './components/Footer'
import AgeVerification from './components/AgeVerification'
import CartDrawer from './components/CartDrawer'
import InfoDrawer from './components/InfoDrawer'
import AdminPanel from './components/AdminPanel'

function AppInner() {
  const [ageVerified, setAgeVerified] = useState(false)
  const [infoOpen, setInfoOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {!ageVerified && <AgeVerification onVerify={() => setAgeVerified(true)} />}

      <Header
        onInfoOpen={() => setInfoOpen(true)}
        onAdminOpen={() => setAdminOpen(true)}
      />

      <HeroBanner />
      <Categories />
      <BestSellers />
      <BrandShowcase />
      <WhyChooseUs />
      <SaleProducts />
      <Footer />

      {/* Drawers & Panels */}
      <CartDrawer />
      <InfoDrawer open={infoOpen} onClose={() => setInfoOpen(false)} />
      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  )
}

function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  )
}

export default App
