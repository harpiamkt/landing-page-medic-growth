export function CountryFlag({ country, square = false }: { country: 'es' | 'br'; square?: boolean }) {
  return (
    <span role="img" aria-label={country === 'es' ? 'España' : 'Brasil'} className={`relative inline-block h-3.5 w-5 shrink-0 overflow-hidden ${square ? 'rounded-none' : 'rounded-sm'} ${country === 'es' ? 'bg-[#AA151B]' : 'bg-[#159447]'}`}>
      {country === 'es' ? <span className="absolute inset-x-0 top-1 h-1.5 bg-[#F1BF00]" /> : <span className="absolute left-1.5 top-0.5 h-2.5 w-2.5 rotate-45 bg-[#FFDF00]" />}
    </span>
  )
}
