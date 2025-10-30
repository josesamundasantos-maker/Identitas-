import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { motion } from 'framer-motion'

const translations = {
  pt: {
    hero_sub: 'A tua Identidade Digital com impacto e propósito.',
    explore: 'Explorar',
    services: 'Serviços',
    about: 'Sobre Nós',
    about_text: 'A Identitas nasceu com o propósito de elevar marcas e identidades digitais, aliando criatividade, tecnologia e autenticidade.',
    contact: 'Contacto',
    contact_text: 'Pronto para dar vida à tua Identidade Digital?',
    send_email: 'Enviar Email'
  },
  en: {
    hero_sub: 'Your Digital Identity with impact and purpose.',
    explore: 'Explore',
    services: 'Services',
    about: 'About Us',
    about_text: 'Identitas was founded to elevate brands and digital identities by combining creativity, technology and authenticity.',
    contact: 'Contact',
    contact_text: 'Ready to bring your Digital Identity to life?',
    send_email: 'Send Email'
  }
}

export default function Home(){
  const [lang, setLang] = useState('pt')
  const t = (key)=> translations[lang][key] || key
  const [loading, setLoading] = useState(true)
  React.useEffect(()=>{
    const tmr = setTimeout(()=> setLoading(false), 1400)
    return ()=> clearTimeout(tmr)
  },[])

  if(loading){
    return (
      <div className="flex items-center justify-center h-screen" style={{background:'#7B0000'}}>
        <motion.img src="/isotipo.png" alt="Identitas" className="w-28 h-28" animate={{ rotate: [0,8,-8,0], scale: [1,1.06,0.98,1] }} transition={{ repeat: Infinity, duration: 1.2 }} />
      </div>
    )
  }

  return (
    <div className="antialiased text-gray-900">
      <Navbar lang={lang} setLang={setLang} />
      <main className="pt-20">
        <Hero t={t} />
        <Services t={t} />
        <About t={t} />
        <Contact t={t} />
        <Footer />
      </main>
    </div>
  )
}
