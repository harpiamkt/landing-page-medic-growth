'use client'

import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { CountryFlag } from './country-flag'
import type { CaseContent } from './types'

const images = {
  newSite: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mockup%20Site%20Novo%20Dr%20Domingo-fCxkUd2xHgSRXzpbqxQDVtfopVg7Xi.jpeg',
  oldSite: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mockup%20Site%20Antigo%20Dr%20Domingo%20Bodet-utaxZ6VYduBfyoLWet6Koq3bQdqmk3.jpeg',
  logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3%20-%20PNG-Web-Fondo-Transparente-Logo-Dr-Bodet-ZBhJEPKcT3eowY4wQxeHyillmFW6T0.png',
  logoLight: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6%20-%20PNG-Perfil-Redondo-Vertical-Logo-Dr-Bodet-ZPV2XyVveI7Na0RHAPcjb7k8njVjZW.jpg',
  logoDark: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7%20-%20PNG-Perfil-Vertical-Fondo-Oscuro-Logo-Dr-Bodet-NXapwTnpQSQsmKEP9upt1pPE9dgThk.jpg',
  stationery: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Papelaria-eCTJFn3ZzPFiGjEqDDc2V6KwSBkdLl.jpeg',
  reception: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Recep%C3%A7%C3%A3o-AUyFZyYlHwtVD9wVDZb7gJTrdVbSkn.jpeg',
}

export function BodetCase({ project, showTestimonial = false, testimonial }: { project: CaseContent; showTestimonial?: boolean; testimonial?: { text: string; portrait: string } }) {
  const { language } = useLanguage()
  const es = language === 'es'
  return (
    <>
      <section className="flex min-h-screen items-center bg-[#0E241D] pb-10 pt-24 text-white lg:pb-8 lg:pt-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Link href={`/cases?lang=${language}`} className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"><ArrowLeft size={16} />{es ? 'Volver a Cases' : 'Voltar para Cases'}</Link>
          <div className="mt-6 grid items-center gap-10 lg:mt-5 lg:grid-cols-2 lg:gap-10">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#C8A962]">— {es ? 'CASO INTERNACIONAL' : 'CASE INTERNACIONAL'}</p>
              <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:whitespace-nowrap lg:text-[46px] xl:text-[52px]">Dr. Domingo Bodet</h1>
              <p className="mt-3 max-w-lg font-serif text-lg leading-snug text-white/85 sm:text-xl">Especialista en Cirugía de Mohs y Cáncer de Piel</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/65"><CountryFlag country="es" square /> Barcelona, España</p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/65">{project.summary[language]}</p>
              <div className="mt-5 flex flex-wrap gap-2">{[es ? 'Web médica' : 'Web Médica', 'SEO & IA (GEO)', 'ES / CA / EN'].map((tag) => <span key={tag} className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/80">{tag}</span>)}</div>
              <a href="#sobre" className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-[#C8A962] hover:text-white">{es ? 'Explorar proyecto' : 'Explorar projeto'} <ArrowDown size={17} className="animate-bounce" /></a>
            </div>
            <div className="flex items-center justify-center bg-transparent"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mockup%20Site%20Novo%20Fundo%20trasparente%20Hero%20Section-v40YyAfMUApbFWtLWfg1fUCEc1dGTG.png" alt={es ? 'Nueva web del Dr. Bodet en ordenador y móvil' : 'Novo site do Dr. Bodet em computador e celular'} className="h-auto w-full max-w-[640px] object-contain" /></div>
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-[#F7F8F6] py-24 text-[#0E241D] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 text-center"><p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#A78B54]">— {es ? 'EL PROYECTO' : 'O PROJETO'}</p><h2 className="font-serif text-4xl font-bold sm:text-5xl">{es ? 'Sobre el proyecto' : 'Sobre o projeto'}</h2></div>
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
            <div className="lg:sticky lg:top-28"><div className="relative overflow-hidden rounded-2xl bg-white"><img src={images.oldSite} alt={es ? 'Web anterior del Dr. Bodet en ordenador y móvil' : 'Site anterior do Dr. Bodet em computador e celular'} className="aspect-[4/3] w-full object-cover" /><span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#0E241D]">{es ? 'Situación anterior (2015)' : 'Cenário Anterior (2015)'}</span></div></div>
            <div className="flex flex-col gap-12 lg:py-8">
              <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#A78B54]">{es ? 'EL PUNTO DE PARTIDA' : 'O PONTO DE PARTIDA'}</p><h3 className="mb-5 font-serif text-3xl font-bold">{es ? 'El desafío' : 'O Desafio'}</h3><p className="text-base leading-relaxed text-[#5F6C64]">{project.challenge?.[language]}</p></div>
              <div className="h-px bg-[#E0E6E0]" />
              <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#A78B54]">{es ? 'EL CAMINO' : 'O CAMINHO'}</p><h3 className="mb-5 font-serif text-3xl font-bold">{es ? 'La solución propuesta' : 'A Solução Proposta'}</h3><p className="text-base leading-relaxed text-[#5F6C64]">{project.solution?.[language]}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-[#0E241D] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 max-w-3xl"><p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#A78B54]">— {es ? 'IDENTIDAD Y EXPERIENCIA' : 'IDENTIDADE & EXPERIÊNCIA'}</p><h2 className="text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">{es ? 'Identidad visual y nuevo ecosistema digital.' : 'Identidade visual & novo ecossistema digital.'}</h2></div>
          <div className="flex flex-col gap-5">
            <div className="grid overflow-hidden rounded-2xl border border-[#ECEFEA] lg:grid-cols-2">
              <div className="flex min-h-64 items-center justify-center bg-[#F7F5F0] p-12 sm:p-20"><img src={images.logo} alt="Dr. Bodet Dermatología" className="h-auto w-full max-w-md object-contain" /></div>
              <div className="flex flex-col justify-center bg-[#FAFBFA] p-8 sm:p-12 lg:p-16"><p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#B89668]">{es ? 'EL SIGNIFICADO DETRÁS DE LA MARCA' : 'O SIGNIFICADO POR TRÁS DA MARCA'}</p><p className="font-serif text-2xl leading-snug text-[#0E1726] sm:text-3xl">{es ? 'El símbolo une la letra ‘B’ de Bodet en un trazo continuo con un brote que representa la regeneración, la precisión y el cuidado que exige la dermatología médico-quirúrgica.' : 'O símbolo une a letra ‘B’ de Bodet em um traço contínuo com um broto que representa a regeneração, a precisão e o cuidado que exige a dermatologia médico-cirúrgica.'}</p></div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <figure className="overflow-hidden rounded-2xl border border-[#ECEFEA] bg-[#F7F5F0]"><img src={images.logoLight} alt={es ? 'Versión vertical clara de la marca Dr. Bodet' : 'Versão vertical clara da marca Dr. Bodet'} className="aspect-square w-full object-cover" /><figcaption className="px-6 py-5 text-xs font-medium text-[#65736A]">{es ? 'Versión vertical • Papelería y perfil' : 'Versão Vertical • Papelaria & Perfil'}</figcaption></figure>
              <figure className="overflow-hidden rounded-2xl bg-[#0E1726]"><img src={images.logoDark} alt={es ? 'Versión oscura de la marca Dr. Bodet' : 'Versão escura da marca Dr. Bodet'} className="aspect-square w-full object-cover" /><figcaption className="px-6 py-5 text-xs font-medium text-white/70">{es ? 'Versión institucional • Fondo oscuro' : 'Versão Institucional • Fundo Escuro'}</figcaption></figure>
              <div className="flex flex-col justify-between rounded-2xl border border-[#ECEFEA] bg-[#F7F8F6] p-8"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78B54]">{es ? 'PALETA Y TIPOGRAFÍA' : 'PALETA & TIPOGRAFIA'}</p><p className="mt-8 font-serif text-6xl text-[#0E1726]">Aa</p><p className="mt-3 text-sm text-[#65736A]">{es ? 'Elegancia editorial y claridad contemporánea.' : 'Elegância editorial e clareza contemporânea.'}</p></div><div className="mt-12 flex flex-col gap-4">{[{ color: '#0E1726', name: es ? 'Azul profundo' : 'Azul Profundo' }, { color: '#B89668', name: es ? 'Dorado botánico' : 'Dourado Botânico' }, { color: '#F7F5F0', name: es ? 'Papelería' : 'Papelaria' }].map((swatch) => <div key={swatch.color} className="flex items-center gap-3"><span className="h-10 w-10 rounded-full border border-[#DDE3DE]" style={{ backgroundColor: swatch.color }} /><span className="text-xs font-medium text-[#0E1726]">{swatch.name}<br /><span className="font-normal text-[#65736A]">{swatch.color}</span></span></div>)}</div></div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl bg-[#F7F8F6]"><img src={images.stationery} alt={es ? 'Papelería y recetario de la marca Dr. Bodet' : 'Papelaria e receituário da marca Dr. Bodet'} className="aspect-[4/3] w-full object-cover" /><figcaption className="px-6 py-5 text-xs font-medium text-[#65736A]">{es ? 'Papelería médica y recetario' : 'Papelaria Médica & Receituário'}</figcaption></figure>
              <figure className="overflow-hidden rounded-2xl bg-[#F7F8F6]"><img src={images.reception} alt={es ? 'Recepción de la clínica con la identidad Dr. Bodet' : 'Recepção da clínica com a identidade Dr. Bodet'} className="aspect-[4/3] w-full object-cover" /><figcaption className="px-6 py-5 text-xs font-medium text-[#65736A]">{es ? 'Señalización y entorno clínico' : 'Sinalização & Ambiente Clínico'}</figcaption></figure>
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/5 bg-[#F7F5F0] lg:grid lg:grid-cols-[7fr_3fr]">
              <div className="flex items-center justify-center bg-[#F7F5F0]"><img src={images.newSite} alt={es ? 'Presentación de la nueva web del Dr. Bodet en ordenador y móvil' : 'Apresentação do novo site do Dr. Bodet em computador e celular'} className="h-auto w-full object-contain" /></div>
              <div className="flex flex-col justify-between gap-8 border-t border-black/5 bg-[#F7F5F0] p-6 lg:border-l lg:border-t-0 lg:p-8">
                <div>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#B89668]">— {es ? 'INGENIERÍA Y RENDIMIENTO' : 'ENGENHARIA & PERFORMANCE'}</p>
                  <h3 className="font-serif text-2xl leading-snug text-[#0E241D]">{es ? 'Arquitectura diseñada para Google e IAs' : 'Arquitetura pensada para Google e IAs'}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#5F6C64]">{project.technical?.description[language]}</p>
                  <ul className="mt-6 flex flex-col gap-5">
                    {project.technical?.items.map((item) => (
                      <li key={item.title.pt} className="flex gap-3">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#B89668]" aria-hidden="true" />
                        <p className="text-sm leading-relaxed text-[#5F6C64]"><strong className="font-semibold text-[#0E241D]">{item.title[language]}:</strong> {item.description[language]}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap gap-2">{['ES • CA • EN', es ? 'SEO médico e IA (GEO)' : 'SEO Médico & IA (GEO)', es ? 'Rendimiento optimizado' : 'Performance otimizada', 'SSL & Cloud Global'].map((tag) => <span key={tag} className="rounded-full border border-[#DDE3DE] bg-white px-3 py-1.5 text-xs font-medium text-[#0E241D]">{tag}</span>)}</div>
                  <a href="https://drbodet.com" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0E241D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#24453A]">{es ? 'Visitar web oficial: drbodet.com' : 'Visitar site oficial: drbodet.com'} <ArrowUpRight size={16} /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {showTestimonial && testimonial && <section className="bg-[#F7F8F6] py-24"><div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 md:flex-row"><img src={testimonial.portrait} alt="Dr. Domingo Bodet" className="h-36 w-36 shrink-0 rounded-full object-cover" /><blockquote><span aria-hidden="true" className="font-serif text-6xl text-[#C8A962]">“</span><p className="font-serif text-2xl leading-relaxed text-[#0E241D]">{testimonial.text}</p><footer className="mt-6 text-sm font-medium text-[#65736A]">Dr. Domingo Bodet<br />Colegiado 37842 • Barcelona</footer></blockquote></div></section>}
      <section className="bg-[#0E241D] py-24 text-white lg:py-32"><div className="mx-auto max-w-4xl px-6 text-center"><p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A962]">— {es ? 'EL SIGUIENTE PASO' : 'PRÓXIMO PASSO'}</p><h2 className="text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{es ? '¿Queréis posicionar vuestra clínica como referente en Google y en las IA?' : 'Quer posicionar sua clínica como referência no Google e nas IAs?'}</h2><p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/65">{es ? 'Convirtamos vuestra experiencia en una presencia digital que transmita confianza.' : 'Vamos transformar sua experiência em uma presença digital que transmite confiança.'}</p><Link href={`/?lang=${language}#cta`} className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C8A962] px-7 py-4 text-sm font-semibold text-[#0E241D] transition-colors hover:bg-[#E1C788]">{es ? 'Solicitar diagnóstico gratuito' : 'Agendar Diagnóstico Gratuito'} <ArrowRight size={17} /></Link></div></section>
    </>
  )
}
