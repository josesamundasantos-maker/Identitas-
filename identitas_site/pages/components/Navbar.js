import Image from 'next/image'
import LanguageSwitcher from './LanguageSwitcher'
export default function Navbar({lang, setLang}){
  return (
    <header className="fixed w-full top-0 left-0 z-50 bg-white/60 backdrop-blur-sm border-b">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6 py-3">
        <div className="flex items-center gap-3">
          <img src="/logo-light.png" alt="Identitas" className="h-10 hidden dark:block"/>
          <img src="/logo-dark.png" alt="Identitas" className="h-10 block dark:hidden"/>
        </div>
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-800">
            <li><a href="#home" className="hover:text-identitas-redMain">Home</a></li>
            <li><a href="#servicos" className="hover:text-identitas-redMain">Serviços</a></li>
            <li><a href="#sobre" className="hover:text-identitas-redMain">Sobre</a></li>
            <li><a href="#contacto" className="hover:text-identitas-redMain">Contacto</a></li>
          </ul>
          <LanguageSwitcher lang={lang} setLang={setLang} />
        </div>
      </nav>
    </header>
  )
}
