import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { FILM_ACTS, FILM_DURATION } from './timeline/acts'
import { useTimelineStore } from './store/useTimelineStore'
import { CinematicAudioEngine } from './audio/cinematicScore'

const audio = new CinematicAudioEngine()

function UniverseStage() {
  const coreRef = useRef<{ rotation: { y: number; x: number } } | null>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const tl = gsap.timeline({ paused: true })
    FILM_ACTS.forEach((act) => tl.addLabel(`act${act.id}`, act.start))
    timelineRef.current = tl
    return () => {
      tl.kill()
    }
  }, [])

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05)
    const { isPlaying, time, duration, setTime, decayBeat } = useTimelineStore.getState()
    if (isPlaying) {
      const next = (time + dt) % duration
      setTime(next)
      timelineRef.current?.seek(next)
    }
    decayBeat()
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.25
      coreRef.current.rotation.x += dt * 0.08
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={2.2} color="#38e8ff" />
      <pointLight position={[-10, -5, -8]} intensity={1.8} color="#ff47c2" />
      <mesh ref={coreRef as never}>
        <icosahedronGeometry args={[2.2, 5]} />
        <meshStandardMaterial color="#8c4cff" wireframe emissive="#38e8ff" emissiveIntensity={0.6} />
      </mesh>
    </>
  )
}

export default function App() {
  const sliderRef = useRef<HTMLInputElement>(null)
  const timecodeRef = useRef<HTMLSpanElement>(null)
  const isPlaying = useTimelineStore((s) => s.isPlaying)
  const [soundOn, setSoundOn] = useState(false)
  const [activeAct, setActiveAct] = useState(0)

  // Transient zero-re-render DOM subscription for 60fps scrubber updates
  useEffect(() => {
    let lastAct = -1
    const unsub = useTimelineStore.subscribe(
      (s) => s.time,
      (time) => {
        if (sliderRef.current) sliderRef.current.value = String(time)
        if (timecodeRef.current) {
          timecodeRef.current.textContent = `${time.toFixed(1).padStart(4, '0')}s / ${FILM_DURATION}s`
        }
        const act = FILM_ACTS.find((a) => time >= a.start && time < a.end) ?? FILM_ACTS[FILM_ACTS.length - 1]
        if (act.id !== lastAct) {
          lastAct = act.id
          setActiveAct(act.id)
          audio.playActBoom(act.id)
        }
      },
    )
    return unsub
  }, [])

  const act = FILM_ACTS[activeAct]

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', fontFamily: 'system-ui, sans-serif' }}>
      <Canvas dpr={[1, 2]} frameloop="always" camera={{ fov: 48, near: 0.1, far: 2000, position: [0, 2, 10] }}>
        <UniverseStage />
      </Canvas>

      <div style={{ position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', textAlign: 'center' }}>
        <div style={{ fontSize: 12, letterSpacing: '0.35em', color: act.accent, marginBottom: 10 }}>{act.kicker}</div>
        <h1 style={{ fontSize: 'clamp(36px, 7vw, 84px)', margin: 0, letterSpacing: '-0.03em' }}>{act.title}</h1>
        <p style={{ opacity: 0.75, marginTop: 10 }}>{act.caption}</p>
      </div>

      <div style={{ position: 'fixed', left: '50%', bottom: 24, transform: 'translateX(-50%)', display: 'flex', gap: 12, alignItems: 'center', background: 'rgba(8,10,22,0.72)', padding: '10px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.16)', backdropFilter: 'blur(16px)' }}>
        <button onClick={() => useTimelineStore.getState().setPlaying(!isPlaying)}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <input
          ref={sliderRef}
          type="range"
          min={0}
          max={FILM_DURATION}
          step={0.05}
          defaultValue={0}
          onChange={(e) => useTimelineStore.getState().setTime(Number(e.target.value))}
        />
        <span ref={timecodeRef} style={{ fontVariantNumeric: 'tabular-nums', fontSize: 12 }}>00.0s / 48s</span>
        <button
          onClick={() => {
            if (soundOn) { audio.stop(); setSoundOn(false) }
            else { audio.start(); setSoundOn(true); useTimelineStore.getState().triggerBeat(1) }
          }}
        >
          {soundOn ? 'Sound On' : 'Sound Off'}
        </button>
      </div>
    </div>
  )
}
