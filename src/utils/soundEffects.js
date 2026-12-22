// Precision Web Audio Synthesizer for High-End Hospitality
// Generates physical acoustic bell resonances without external audio file latency

class HospitalityAcoustics {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensureContext() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  // Authentic Solid Brass Front-of-House Service Bell
  playServiceBell() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const now = this.ctx.currentTime;
      
      // Fundamental pitch + resonant overtones
      const frequencies = [1046.5, 2093.0, 3135.9];
      const gains = [0.22, 0.08, 0.03];

      frequencies.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        gainNode.gain.setValueAtTime(gains[idx], now);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 1.25);
      });
    } catch {
      // Audio policies
    }
  }

  // Kitchen Expediter Fire Notification (Deep Brass Chime)
  playOrderFired() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.65);
    } catch {
      // Graceful degradation
    }
  }

  // Silent Attendant Dispatch Buzzer (Discreet 2-tone)
  playStaffDispatch() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const now = this.ctx.currentTime;
      [784, 1046.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.1);

        gain.gain.setValueAtTime(0.14, now + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + i * 0.1);
        osc.stop(now + i * 0.1 + 0.35);
      });
    } catch {
      //
    }
  }

  // Course Ready for Table
  playCourseReady() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const now = this.ctx.currentTime;
      [659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);

        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.45);
      });
    } catch {
      //
    }
  }
}

export const acoustics = new HospitalityAcoustics();
