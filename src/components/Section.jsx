// Layout Swiss: judul di kolom kiri, isi di kanan.
export default function Section({ id, title, children, tone = '' }) {
  return (
    <section id={id} className={`border-t border-neutral-200 dark:border-neutral-800 ${tone}`}>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-12 md:gap-10 md:py-28 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight md:col-span-3 md:sticky md:top-24 md:self-start">{title}</h2>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  )
}
export const ph = 'text-neutral-600 dark:text-neutral-400'
