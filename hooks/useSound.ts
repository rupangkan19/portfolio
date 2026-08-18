'use client'
import { useCallback, useRef } from 'react'

const STORAGE_KEY = 'cube_sound_played'

export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null)

  const playClick = useCallback(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(STORAGE_KEY)) return

    try {
      if (!ctxRef.current) {
        ctxRef.current = new AudioContext()
      }
      const ctx = ctxRef.current

      // Mechanical click: sharp noise burst with fast exponential decay
      const sampleRate = ctx.sampleRate
      const duration = 0.08
      const buffer = ctx.createBuffer(1, sampleRate * duration, sampleRate)
      const data = buffer.getChannelData(0)

      for (let i = 0; i < data.length; i++) {
        const t = i / sampleRate
        // White noise × exponential decay — sounds like a hard plastic click
        data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 120) * 0.6
      }

      // Second harmonic layer for the "snap" quality
      for (let i = 0; i < data.length; i++) {
        const t = i / sampleRate
        data[i] += Math.sin(2 * Math.PI * 800 * t) * Math.exp(-t * 200) * 0.2
      }

      const source = ctx.createBufferSource()
      source.buffer = buffer

      const gain = ctx.createGain()
      gain.gain.value = 0.5

      source.connect(gain)
      gain.connect(ctx.destination)
      source.start()

      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // AudioContext not available — silent fallback
    }
  }, [])

  return { playClick }
}
