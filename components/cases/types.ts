export type CaseContent = {
  slug: string
  name: string
  specialty: { pt: string; es: string }
  location: string
  country: 'es' | 'br'
  category: 'web' | 'marketing' | 'commercial'
  summary: { pt: string; es: string }
  image?: string
  published: boolean
  challenge?: { pt: string; es: string }
  solution?: { pt: string; es: string }
  technical?: {
    description: { pt: string; es: string }
    items: Array<{
      title: { pt: string; es: string }
      description: { pt: string; es: string }
    }>
  }
}
