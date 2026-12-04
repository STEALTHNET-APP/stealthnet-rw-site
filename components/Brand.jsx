import Link from 'next/link'

export default function Brand() {
  return (
    <Link href="/" prefetch={false} className="brand" aria-label="STEALTHNET — главная">
      <img src="/brand.svg" alt="" width="34" height="34" className="brand-symbol" />
      <span className="brand-name">
        Stealthnet <b>RW</b>
      </span>
    </Link>
  )
}
