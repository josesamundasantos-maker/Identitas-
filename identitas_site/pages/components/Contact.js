import { motion } from 'framer-motion'
export default function Contact({t}){
  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 className="text-3xl font-montserrat font-bold mb-8 text-identitas-redDark" initial={{opacity:0, y:40}} whileInView={{opacity:1, y:0}} transition={{duration:0.8}}>{t('contact')}</motion.h2>
        <motion.p className="text-gray-600 mb-8" initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:1}}>{t('contact_text')}</motion.p>
        <a href="mailto:ola@identitas.example" className="bg-identitas-redMain text-white px-8 py-3 rounded-full font-semibold hover:bg-identitas-redLight transition">{t('send_email')}</a>
      </div>
    </section>
  )
}
