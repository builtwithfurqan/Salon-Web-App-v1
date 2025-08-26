import React from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import ContactForm from './components/contact/ContactForm'
import FloatingButton from './components/FloatingButton'
import Services from './components/serices/Services'
import Reviews from './components/reviews/Reviews'
import About from './components/about/About'
import TeamSection from './components/team/TeamSection'

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <TeamSection />
      <ContactForm />
      <FloatingButton />
    </>
  )
}

export default App