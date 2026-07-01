'use client'

import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const percent = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, percent)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    updateFromClientX(e.clientX)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    updateFromClientX(e.clientX)
  }
  const onPointerUp = () => {
    dragging.current = false
  }

  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Before &amp; After"
          title="Real transformations, brilliant results"
          description="Drag the slider to see the difference our treatments make. Placeholder images shown here can be replaced with your clinic's real cases."
        />

        <Reveal delay={2}>
          <div
            ref={containerRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            className="relative mx-auto mt-12 aspect-[16/10] max-w-4xl select-none overflow-hidden rounded-[2rem] border-8 border-background shadow-2xl shadow-primary/15 touch-none"
          >
            {/* after (base) */}
            <Image
              src="/images/smile-after.webp"
              alt="Smile after dental treatment"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 900px"
            />
            <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
              After
            </span>

            {/* before (clipped) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <Image
                src="/images/smile-before.webp"
                alt="Smile before dental treatment"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 900px"
              />
              <span className="absolute left-4 top-4 rounded-full bg-foreground/80 px-3 py-1 text-xs font-semibold text-background shadow-lg">
                Before
              </span>
            </div>

            {/* handle */}
            <div
              className="absolute inset-y-0 z-10 flex w-1 cursor-ew-resize items-center justify-center bg-background"
              style={{ left: `calc(${pos}% - 2px)` }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary bg-background text-primary shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
