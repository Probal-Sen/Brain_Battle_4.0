export function Logo() {
  return (
    <a href="/#home" className="flex items-center gap-3 py-2" aria-label="Brain Battle 4.0, go to top">
      <img src="/favicon.svg" alt="" width="32" height="32" />
      <span className="font-head text-sm font-bold uppercase tracking-[.14em] whitespace-nowrap">
        Brain Battle <span className="text-lime">4.0</span>
      </span>
    </a>
  )
}
