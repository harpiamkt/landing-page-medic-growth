'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { LanguageProvider } from '@/components/language-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

function ShellContent({ children }: { children: React.ReactNode }) {
  const params = useSearchParams()
  return (
    <LanguageProvider initialLanguage={params.get('lang') === 'es' ? 'es' : 'pt'}>
      <div id="page-content">
        <Navbar />
        <main data-localized>{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export function CasesShell({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}><ShellContent>{children}</ShellContent></Suspense>
}
