import { motion } from 'framer-motion'
export default function About({t}){
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2 className="text-3xl font-montserrat font-bold mb-8 text-identitas-redDark" initial={{opacity:0, y:40}} whileInView={{opacity:1, y:0}} transition={{duration:0.8}}>{t('about')}</motion.h2>
        <motion.p className="text-gray-600 max-w-3xl mx-auto leading-relaxed" initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:1}}>
          {t('about_text')}
        </motion.p>
      </div>
    </section>
  )
}
