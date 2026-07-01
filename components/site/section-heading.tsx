import { Reveal } from './reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  light?: boolean
}) {
  return (
    <div
      className={
        align === 'center'
          ? 'mx-auto max-w-2xl text-center'
          : 'max-w-2xl text-left'
      }
    >
      <Reveal>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${
            light
              ? 'bg-primary-foreground/15 text-primary-foreground'
              : 'bg-primary/10 text-primary'
          }`}
        >
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={1}>
        <h2
          className={`mt-5 text-pretty font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1] ${
            light ? 'text-primary-foreground' : 'text-foreground'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={2}>
          <p
            className={`mt-4 text-pretty text-base leading-relaxed sm:text-lg ${
              light ? 'text-primary-foreground/80' : 'text-muted-foreground'
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
