import React from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import ContactForm from './components/contact/ContactForm'
import FloatingButton from './components/FloatingButton'
import Services from './components/serices/Services'
import Reviews from './components/reviews/Reviews'
import About from './components/about/About'
import TeamSection from './components/team/TeamSection'
import Footer from './components/footer/Footer'

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <TeamSection />
      <Footer />
      <ContactForm />
      <FloatingButton />
    </>
  )
}

export default App