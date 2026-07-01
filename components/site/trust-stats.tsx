'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { stats } from '@/lib/site-data'

function Counter({
  value,
  suffix,
  decimals = 0,
  start,
}: {
  value: number
  suffix: string
  decimals?: number
  start: boolean
}) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 1600
    const startTime = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, value])

  return (
    <span>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function TrustStats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-3xl border border-border/60 bg-background/90 p-6 shadow-2xl shadow-primary/10 backdrop-blur-xl sm:gap-6 sm:p-8 lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <p className="font-heading text-4xl font-extrabold text-primary sm:text-5xl">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
                start={inView}
              />
            </p>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
