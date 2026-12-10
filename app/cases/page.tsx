import type { Metadata } from 'next'
import { cms } from '@/lib/cms'
import { CasesShell } from '@/components/cases/cases-shell'
import { CasesIndex } from '@/components/cases/cases-index'

export const metadata: Metadata = {
  title: 'Cases | Medic Growth',
  description: 'Conheça projetos de posicionamento, marketing e crescimento para médicos e clínicas.',
}

export default async function CasesPage() {
  const entries = await cms.getEntries('cases')
  // Para reativar os cards em preparação, como o da Dra. Letícia:
  // const cases = entries.map((entry) => ({ slug: entry.slug, ...entry.data })).sort((a, b) => Number(b.published) - Number(a.published))
  const cases = entries
    .filter((entry) => entry.data.published)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
  return <CasesShell><CasesIndex cases={cases} /></CasesShell>
}
