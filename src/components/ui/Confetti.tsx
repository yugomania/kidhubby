'use client'

import { useEffect, useState } from 'react'

interface ConfettiProps {
  active: boolean
  durationMs?: number
}

interface Particle {
  id: number
  x: number
  y: number
  color: string
  size: number
  rotation: number
  delay: number
}

const COLORS = ['#F59E0B', '#10B981', '#6366F1', '#EC4899', '#3B82F6', '#8B5CF6', '#EF4444', '#14B8A6']

export function Confetti({ active, durationMs = 4000 }: ConfettiProps) {
  const [particles, setParticles] = useState<Particle[]>([])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active) {
      setVisible(false)
      return
    }

    const newParticles: Particle[] = Array.from({ length: 48 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * -20,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 10 + 8,
      rotation: Math.random() * 360,
      delay: Math.random() * 0.5,
    }))

    setParticles(newParticles)
    setVisible(true)

    const timer = setTimeout(() => {
      setVisible(false)
    }, durationMs)

    return () => clearTimeout(timer)
  }, [active, durationMs])

  if (!visible) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-sm animate-bounce"
          style={{
            left: `${p.x}%`,
            top: `${Math.random() * 80 + 10}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.6}px`,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg)`,
            transition: 'all 3s ease-out',
          }}
        />
      ))}
    </div>
  )
}
