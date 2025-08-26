import React from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import ContactForm from './components/contact/ContactForm'
import FloatingButton from './components/FloatingButton'
import Services from './components/serices/Services'

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <ContactForm />

      <FloatingButton />
    </>
  )
}

export default App