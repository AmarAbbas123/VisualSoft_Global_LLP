/**
 * Synthesizes a celestial, warm ambient drone for Vesper using native Web Audio API.
 * Uses soft sine and triangle oscillators with subtle detuning and lowpass filtering.
 */

class VesperAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private filter: BiquadFilterNode | null = null;
  private isPlaying = false;
  private volume = 0.25;

  private initContext() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public start() {
    try {
      this.initContext();
      if (!this.ctx) return;

      // Master gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(this.volume, this.ctx.currentTime + 2.5);
      this.masterGain.connect(this.ctx.destination);

      // Lowpass filter with subtle warmth
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(320, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(2, this.ctx.currentTime);
      this.filter.connect(this.masterGain);

      // Frequencies for a lush D minor 9th / ambient chord:
      // D2 (73.42Hz), A2 (110Hz), F3 (174.61Hz), C4 (261.63Hz), E4 (329.63Hz)
      const frequencies = [73.42, 110.0, 174.61, 261.63, 329.63];

      this.oscillators = [];

      frequencies.forEach((freq, idx) => {
        if (!this.ctx || !this.filter) return;
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        // Alternate sine and warm triangle
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Micro-detune for organic celestial chorus
        const detuneAmount = (idx - 2) * 4.5;
        osc.detune.setValueAtTime(detuneAmount, this.ctx.currentTime);

        // Lower gain for higher frequencies
        const baseLevel = idx === 0 ? 0.35 : idx === 1 ? 0.25 : 0.12;
        oscGain.gain.setValueAtTime(baseLevel, this.ctx.currentTime);

        osc.connect(oscGain);
        oscGain.connect(this.filter);
        osc.start();
        this.oscillators.push(osc);
      });

      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  public stop() {
    if (!this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }

    try {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.2);

      setTimeout(() => {
        this.oscillators.forEach(osc => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Ignore
          }
        });
        this.oscillators = [];
        this.isPlaying = false;
      }, 1300);
    } catch {
      this.isPlaying = false;
    }
  }

  public triggerImpulseChime() {
    // Subtle, high ethereal harmonic ping when user triggers particle burst
    if (!this.isPlaying || !this.ctx || !this.filter) return;
    try {
      const ping = this.ctx.createOscillator();
      const pingGain = this.ctx.createGain();

      ping.type = 'sine';
      // High harmonic E5 (659.25Hz) or A5 (880Hz)
      ping.frequency.setValueAtTime(880, this.ctx.currentTime);
      ping.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.8);

      pingGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);

      ping.connect(pingGain);
      pingGain.connect(this.masterGain || this.ctx.destination);

      ping.start();
      ping.stop(this.ctx.currentTime + 0.85);
    } catch {
      // Ignore
    }
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx && this.isPlaying) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }
}

export const vesperAudio = new VesperAudioEngine();

