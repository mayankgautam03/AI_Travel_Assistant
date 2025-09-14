import React from 'react'
import Navbar from './Navbar'
import Features from './Features'
import HowItWorks from './HowItWorks'
import Testimonials from './Testimonials'
import Footer from './Footer'
import Header from './Header'

function Home() {
  return (
    <div>
        
      <Header />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default Home