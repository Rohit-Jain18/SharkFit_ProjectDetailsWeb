import type { ReactNode } from "react"

export function SectionTitle({
  id,
  eyebrow,
  title,
  children,
}: { id: string; eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div id={id} className="mx-auto max-w-6xl px-4">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{eyebrow}</p>
      <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-balance">{title}</h2>
      {children ? <div className="mt-3 text-muted-foreground">{children}</div> : null}
    </div>
  )
}
