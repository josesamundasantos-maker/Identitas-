import { motion } from 'framer-motion'
const items = [
  { title: 'Branding Digital', desc: 'Construímos a tua marca digital com autenticidade e estratégia.' },
  { title: 'Design & Web', desc: 'Criação de websites dinâmicos, modernos e responsivos.' },
  { title: 'Gestão de Identidade', desc: 'Transforma a tua presença online numa referência confiável.' },
]
export default function Services({t}){
  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2 className="text-3xl font-montserrat font-bold mb-12 text-identitas-redDark" initial={{opacity:0, y:40}} whileInView={{opacity:1, y:0}} transition={{duration:0.8}}>{t('services')}</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((s,i)=> (
            <motion.div key={i} className="bg-white shadow-lg rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300 border-t-4 border-identitas-redMain"
              initial={{opacity:0, y:60}} whileInView={{opacity:1, y:0}} transition={{delay:i*0.15}}>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
