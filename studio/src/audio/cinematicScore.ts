export class CinematicAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private padFilter: BiquadFilterNode | null = null
  private running = false

  private createStereoReverb(ctx: AudioContext, seconds = 2.8): ConvolverNode {
    const length = Math.floor(ctx.sampleRate * seconds)
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.0)
      }
    }
    const convolver = ctx.createConvolver()
    convolver.buffer = buffer
    return convolver
  }

  public start(): void {
    if (this.running) return
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!this.ctx) {
      this.ctx = new AC()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.0001
      this.masterGain.connect(this.ctx.destination)

      const reverb = this.createStereoReverb(this.ctx)
      const revGain = this.ctx.createGain()
      revGain.gain.value = 0.45
      reverb.connect(revGain)
      revGain.connect(this.masterGain)

      this.padFilter = this.ctx.createBiquadFilter()
      this.padFilter.type = 'lowpass'
      this.padFilter.frequency.value = 680
      this.padFilter.Q.value = 2.0

      const padGain = this.ctx.createGain()
      padGain.gain.value = 0.18
      this.padFilter.connect(padGain)
      padGain.connect(this.masterGain)
      padGain.connect(reverb)

      // Detuned C minor 9 analog cosmic pad
      const chordHz = [65.41, 98.0, 130.81, 155.56, 196.0, 293.66]
      const detunes = [-11, 0, 11]
      for (const hz of chordHz) {
        for (const detune of detunes) {
          const osc = this.ctx.createOscillator()
          const gain = this.ctx.createGain()
          osc.type = 'sawtooth'
          osc.frequency.value = hz
          osc.detune.value = detune
          gain.gain.value = 0.028
          osc.connect(gain)
          gain.connect(this.padFilter)
          osc.start()
        }
      }
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    this.masterGain?.gain.cancelScheduledValues(this.ctx.currentTime)
    this.masterGain?.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.35)
    this.running = true
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain) return
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime)
    this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25)
    this.running = false
  }

  public playActBoom(actId: number): void {
    if (!this.running || !this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(145, now)
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.18)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.55, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.15)
    osc.connect(gain)
    gain.connect(this.masterGain)
    osc.start(now)
    osc.stop(now + 1.2)

    if (this.padFilter) {
      this.padFilter.frequency.cancelScheduledValues(now)
      this.padFilter.frequency.setValueAtTime(actId === 3 ? 1900 : 1250, now)
      this.padFilter.frequency.exponentialRampToValueAtTime(actId === 2 ? 420 : 680, now + 2.6)
    }
  }
}
