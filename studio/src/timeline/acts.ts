export interface FilmAct {
  id: number
  label: string
  start: number
  end: number
  kicker: string
  title: string
  subtitle: string
  caption: string
  accent: string
}

export const FILM_DURATION = 48

export const FILM_ACTS: FilmAct[] = [
  {
    id: 0,
    label: 'I · Big Bang',
    start: 0,
    end: 9,
    kicker: 'ACT I · 13.8 BILLION YEARS AGO',
    title: 'SINGULARITY',
    subtitle: 'Ignition of Spacetime',
    caption: 'A dense point of pure radiance ruptures outward in a relativistic shockwave.',
    accent: '#ffaa44',
  },
  {
    id: 1,
    label: 'II · Galaxy',
    start: 9,
    end: 19,
    kicker: 'ACT II · GRAVITY & COLLAPSE',
    title: 'SPIRAL GENESIS',
    subtitle: 'Birth of a Hundred Billion Suns',
    caption: 'Logarithmic spiral arms weave dust lanes around a luminous golden core.',
    accent: '#38e8ff',
  },
  {
    id: 2,
    label: 'III · Black Hole',
    start: 19,
    end: 30,
    kicker: 'ACT III · EVENT HORIZON',
    title: 'HORIZON',
    subtitle: 'Where Light Bends Around Time',
    caption: 'Keplerian plasma orbits the shadow, warped overhead by gravitational lensing.',
    accent: '#ff8a3d',
  },
  {
    id: 3,
    label: 'IV · Warp',
    start: 30,
    end: 38,
    kicker: 'ACT IV · RELATIVISTIC TRANSIT',
    title: 'HYPERDRIVE',
    subtitle: 'Crossing the Deep Void',
    caption: 'Starlight stretches into cyan and violet streaks at the edge of perception.',
    accent: '#64d8ff',
  },
  {
    id: 4,
    label: 'V · Nebula',
    start: 38,
    end: 48,
    kicker: 'ACT V · COSMIC REBIRTH',
    title: 'NEBULA',
    subtitle: 'Stardust Becoming Alive',
    caption: 'We are the universe rendered in light, motion, and memory.',
    accent: '#ff52c8',
  },
]
