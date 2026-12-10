'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import type { CaseContent } from './types'
import { CountryFlag } from './country-flag'

type Filter = 'all' | CaseContent['category']

export function CasesIndex({ cases }: { cases: CaseContent[] }) {
  const { language } = useLanguage()
  const es = language === 'es'
  const [filter, setFilter] = useState<Filter>('all')
  const categories = {
    web: es ? 'Web y Posicionamiento IA' : 'Web & Posicionamento IA',
    marketing: 'Marketing & CRM',
    commercial: 'Comercial',
  }
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: es ? 'Todos' : 'Todos' },
    { value: 'web', label: categories.web },
    { value: 'marketing', label: categories.marketing },
    { value: 'commercial', label: categories.commercial },
  ]
  const visible = filter === 'all' ? cases : cases.filter((item) => item.category === filter)

  return (
    <>
      <section className="bg-[#0E241D] text-white pt-40 pb-24 lg:pt-48 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-7 text-xs font-medium uppercase tracking-[0.2em] text-[#C8A962]">— {es ? 'PORTAFOLIO Y RESULTADOS' : 'PORTFÓLIO & RESULTADOS'}</p>
          <h1 className="max-w-3xl text-balance font-serif text-5xl font-bold leading-[1.08] sm:text-6xl lg:text-7xl">{es ? 'Casos reales de crecimiento médico.' : 'Cases reais de crescimento médico.'}</h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 lg:text-lg">{es ? 'Estrategia, creatividad y tecnología para transformar la presencia de quienes cuidan de las personas.' : 'Estratégia, criatividade e tecnologia para transformar a presença de quem cuida de pessoas.'}</p>
        </div>
      </section>
      <section className="bg-[#F7F8F6] py-20 text-[#0E241D] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-wrap items-center gap-2" aria-label={es ? 'Filtrar casos' : 'Filtrar cases'}>
            {filters.map((item) => <button key={item.value} type="button" onClick={() => setFilter(item.value)} aria-pressed={filter === item.value} className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${filter === item.value ? 'border-[#0E241D] bg-[#0E241D] text-white' : 'border-[#DDE3DE] bg-transparent text-[#0E241D] hover:border-[#0E241D]'}`}>{item.label}</button>)}
          </div>
          {visible.length === 0 ? <p className="py-12 text-[#65736A]">{es ? 'Próximamente compartiremos nuevos proyectos en esta categoría.' : 'Em breve, compartilharemos novos projetos nesta categoria.'}</p> : (
            <div className="grid gap-8 md:grid-cols-2">
              {visible.map((item) => (
                <article key={item.slug} className="overflow-hidden rounded-2xl border border-[#E7EBE7] bg-white">
                  <div className={`flex aspect-[16/10] items-center justify-center overflow-hidden ${item.published ? 'bg-[#EDE8E2]' : 'bg-[#F1F3F0]'}`}>
                    {item.image && <img src={item.image} alt={item.published ? (es ? 'Nueva web del Dr. Domingo Bodet en ordenador y móvil' : 'Novo site do Dr. Domingo Bodet em computador e celular') : `Logo ${item.name}`} className={item.published ? 'h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]' : 'max-h-28 w-2/3 object-contain'} />}
                  </div>
                  <div className="flex flex-col items-start p-7 sm:p-9">
                    <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-widest text-[#8C7549]"><span>{categories[item.category]}</span><span className="text-[#D4DDD6]">/</span><span className="inline-flex items-center gap-1.5 normal-case tracking-normal text-[#65736A]"><MapPin size={14} aria-hidden="true" /><CountryFlag country={item.country} />{item.location}</span></div>
                    <h2 className="font-serif text-3xl font-bold">{item.name}</h2>
                    <p className="mt-2 text-sm font-medium text-[#65736A]">{item.specialty[language]}</p>
                    <p className="mt-5 max-w-md text-sm leading-relaxed text-[#65736A]">{item.summary[language]}</p>
                    {item.published ? <Link href={`/cases/${item.slug}?lang=${language}`} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#A58B51]">{es ? 'Ver estudio de caso' : 'Ver estudo de caso'} <ArrowUpRight size={16} aria-hidden="true" /></Link> : <span className="mt-7 text-sm font-semibold text-[#8A978D]">{es ? 'Próximamente' : 'Em breve'}</span>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
