'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export interface Heart {
  id: number
  x: number
  y: number
  emoji?: string
}

export function useHeartEmitter() {
  const [hearts, setHearts] = useState<Heart[]>([])
  const [mounted, setMounted] = useState(false)
  const idRef = useRef(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  const emitAt = (x: number, y: number, emoji = '💗') => {
    const id = idRef.current++
    setHearts(prev => [...prev, { id, x, y, emoji }])
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== id))
    }, 2000)
  }

  const emitFromElement = (element: HTMLElement | null, emoji = '💗') => {
    if (!element) return
    const rect = element.getBoundingClientRect()
    const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 20
    const y = rect.top - 10
    emitAt(x, y, emoji)
  }

  return { hearts, emitAt, emitFromElement, mounted }
}

export function HeartsOverlay({ hearts }: { hearts: Heart[] }) {
  if (typeof document === 'undefined') return null
  
  return createPortal(
    <>
      {hearts.map(h => (
        <div
          key={h.id}
          style={{
            position: 'fixed',
            left: h.x,
            top: h.y,
            pointerEvents: 'none',
            zIndex: 2147483647,
            animation: 'bubbleUp 2s ease-out forwards',
          }}
        >
          <span className="text-3xl">{h.emoji ?? '💗'}</span>
        </div>
      ))}
    </>,
    document.body
  )
}