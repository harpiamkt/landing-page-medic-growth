import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cms } from '@/lib/cms'
import { CasesShell } from '@/components/cases/cases-shell'
import { BodetCase } from '@/components/cases/bodet-case'

export const metadata: Metadata = {
  title: 'Dr. Domingo Bodet | Cases Medic Growth',
  description: 'Identidade visual e ecossistema digital para o Dr. Domingo Bodet, especialista em dermatologia e cirurgia de Mohs em Barcelona.',
}

export default async function BodetCasePage() {
  const entry = await cms.getEntry('cases', 'dr-domingo-bodet')
  if (!entry || !entry.data.published) notFound()
  return <CasesShell><BodetCase project={{ slug: entry.slug, ...entry.data }} showTestimonial={false} /></CasesShell>
}
