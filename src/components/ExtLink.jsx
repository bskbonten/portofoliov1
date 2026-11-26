// Tautan yang otomatis nonaktif bila href kosong (belum diisi).
export default function ExtLink({ href, children, className = '', external = true }) {
  if (!href)
    return <span title="Belum diisi di src/data/portfolio.js" aria-disabled="true" className={`${className} cursor-not-allowed opacity-40`}>{children}</span>
  return <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={className}>{children}</a>
}
