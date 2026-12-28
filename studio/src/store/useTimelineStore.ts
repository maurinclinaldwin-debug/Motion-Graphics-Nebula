import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { FILM_DURATION } from '../timeline/acts'

interface TimelineState {
  time: number
  duration: number
  isPlaying: boolean
  beatEnergy: number
  setTime: (time: number) => void
  setPlaying: (playing: boolean) => void
  triggerBeat: (amount?: number) => void
  decayBeat: () => void
}

/**
 * Transient Zustand store decoupled from 60fps React re-renders.
 * Read via `useTimelineStore.getState()` inside R3F `useFrame`.
 * Subscribe with selectors to mutate DOM scrubber refs directly.
 */
export const useTimelineStore = create<TimelineState>()(
  subscribeWithSelector((set) => ({
    time: 0,
    duration: FILM_DURATION,
    isPlaying: true,
    beatEnergy: 0,
    setTime: (time) => set({ time }),
    setPlaying: (isPlaying) => set({ isPlaying }),
    triggerBeat: (amount = 1) => set({ beatEnergy: amount }),
    decayBeat: () => set((s) => ({ beatEnergy: s.beatEnergy * 0.93 })),
  })),
)
