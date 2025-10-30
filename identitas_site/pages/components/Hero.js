import { motion } from 'framer-motion'
export default function Hero({t}){
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-identitas-redDark via-identitas-redMain to-identitas-redLight text-white text-center px-6">
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <h1 className="text-5xl md:text-6xl font-montserrat font-bold mb-4">Identitas</h1>
        <p className="text-lg md:text-xl font-light mb-6">{t('hero_sub')}</p>
        <a href="#servicos" className="bg-white text-identitas-redDark px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">{t('explore')}</a>
      </motion.div>
    </section>
  )
}
