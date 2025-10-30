export default function LanguageSwitcher({lang, setLang}){
  return (
    <div className="flex items-center gap-2">
      <button aria-label="Português" onClick={()=>setLang('pt')} className={'p-1 rounded ' + (lang==='pt'?'ring-2 ring-offset-1 ring-gray-200':'') }>
        <img src="/flag-pt.svg" alt="PT" className="w-6 h-4"/>
      </button>
      <button aria-label="English" onClick={()=>setLang('en')} className={'p-1 rounded ' + (lang==='en'?'ring-2 ring-offset-1 ring-gray-200':'') }>
        <img src="/flag-en.svg" alt="EN" className="w-6 h-4"/>
      </button>
    </div>
  )
}
