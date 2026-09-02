/**
 * Web Audio Ambient & Chill Synthesizer Engine for Port Waikato Master Media Chooser
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private currentChannel: string | null = null;
  private masterGain: GainNode | null = null;
  private nodes: Array<{ stop?: () => void; disconnect?: () => void }> = [];
  private loopInterval: number | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMasterVolume(val: number) {
    if (this.masterGain && this.ctx) {
      const clamped = Math.max(0, Math.min(1, val));
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.05);
    }
  }

  public stop() {
    if (this.loopInterval !== null) {
      clearInterval(this.loopInterval);
      this.loopInterval = null;
    }
    this.nodes.forEach((n) => {
      try {
        if (n.stop) n.stop();
        if (n.disconnect) n.disconnect();
      } catch {
        // ignore already stopped
      }
    });
    this.nodes = [];
    this.isPlaying = false;
    this.currentChannel = null;
  }

  public playChannel(channelId: string) {
    this.stop();
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.isPlaying = true;
    this.currentChannel = channelId;

    switch (channelId) {
      case 'beach-waves':
        this.playBeachSurf();
        break;
      case 'river-estuary':
        this.playRiverEstuary();
        break;
      case 'kiwi-dub-mix':
        this.playKiwiDub();
        break;
      case 'sunset-acoustic':
        this.playSunsetChords();
        break;
      default:
        this.playBeachSurf();
    }
  }

  public getStatus() {
    return {
      isPlaying: this.isPlaying,
      currentChannel: this.currentChannel
    };
  }

  private playBeachSurf() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Create pink noise buffer for wave roar
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter for wave swell lowpass
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, ctx.currentTime);

    // LFO to modulate filter and volume for rhythmic waves (every 7 seconds)
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime); // ~7.1s wave cycle

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(320, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const waveGain = ctx.createGain();
    waveGain.gain.setValueAtTime(0.4, ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(waveGain);
    waveGain.connect(this.masterGain);

    whiteNoise.start();
    lfo.start();

    this.nodes.push(whiteNoise, lfo, filter, waveGain, lfoGain);
  }

  private playRiverEstuary() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Stream noise buffer
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.08;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(650, ctx.currentTime);
    bandpass.Q.setValueAtTime(1.8, ctx.currentTime);

    const streamGain = ctx.createGain();
    streamGain.gain.setValueAtTime(0.35, ctx.currentTime);

    noiseSource.connect(bandpass);
    bandpass.connect(streamGain);
    streamGain.connect(this.masterGain);

    // Gentle bird whistle occasional tone
    const playBirdCall = () => {
      if (!this.isPlaying || this.currentChannel !== 'river-estuary') return;
      const birdOsc = ctx.createOscillator();
      const birdGain = ctx.createGain();
      const now = ctx.currentTime;
      const baseFreq = 2400 + Math.random() * 600;

      birdOsc.type = 'sine';
      birdOsc.frequency.setValueAtTime(baseFreq, now);
      birdOsc.frequency.exponentialRampToValueAtTime(baseFreq + 400, now + 0.08);
      birdOsc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.16);

      birdGain.gain.setValueAtTime(0, now);
      birdGain.gain.linearRampToValueAtTime(0.04, now + 0.04);
      birdGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

      birdOsc.connect(birdGain);
      if (this.masterGain) birdGain.connect(this.masterGain);

      birdOsc.start(now);
      birdOsc.stop(now + 0.3);
    };

    noiseSource.start();
    this.nodes.push(noiseSource, bandpass, streamGain);

    this.loopInterval = window.setInterval(() => {
      if (Math.random() > 0.4) {
        playBirdCall();
      }
    }, 4500);
  }

  private playKiwiDub() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Dub delay & feedback
    const delay = ctx.createDelay();
    delay.delayTime.setValueAtTime(0.38, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.48, ctx.currentTime);
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1400, ctx.currentTime);

    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delay.connect(this.masterGain);

    const dubChords = [
      [220, 261.63, 329.63, 392.00], // Am7
      [196, 246.94, 293.66, 349.23], // G7
      [174.61, 220, 261.63, 329.63], // Fmaj7
      [196, 246.94, 293.66, 392.00]  // G
    ];

    let chordIdx = 0;
    const bassNotes = [55, 49, 43.65, 49]; // A1, G1, F1, G1

    const playStep = () => {
      if (!this.isPlaying || this.currentChannel !== 'kiwi-dub-mix') return;
      const now = ctx.currentTime;
      const currentChord = dubChords[chordIdx % dubChords.length];
      const bassFreq = bassNotes[chordIdx % bassNotes.length];

      // Sub Bass note
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'triangle';
      bassOsc.frequency.setValueAtTime(bassFreq, now);
      bassGain.gain.setValueAtTime(0.32, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      bassOsc.connect(bassGain);
      if (this.masterGain) bassGain.connect(this.masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 1.3);

      // Offbeat Reggae/Dub Skank Chords (play on the & of the beat)
      setTimeout(() => {
        if (!this.isPlaying || this.currentChannel !== 'kiwi-dub-mix') return;
        const skankTime = ctx.currentTime;
        currentChord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, skankTime);

          const chopFilter = ctx.createBiquadFilter();
          chopFilter.type = 'bandpass';
          chopFilter.frequency.setValueAtTime(1100, skankTime);
          chopFilter.Q.setValueAtTime(2.0, skankTime);

          gain.gain.setValueAtTime(0.08, skankTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, skankTime + 0.22);

          osc.connect(chopFilter);
          chopFilter.connect(gain);
          gain.connect(delay);
          if (this.masterGain) gain.connect(this.masterGain);

          osc.start(skankTime);
          osc.stop(skankTime + 0.25);
        });
      }, 350);

      chordIdx++;
    };

    playStep();
    this.loopInterval = window.setInterval(playStep, 1500);
  }

  private playSunsetChords() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C major pentatonic
    let step = 0;

    const playTone = () => {
      if (!this.isPlaying || this.currentChannel !== 'sunset-acoustic') return;
      const now = ctx.currentTime;
      const freq = scale[step % scale.length];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(gain);
      if (this.masterGain) gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.3);

      step = (step + Math.floor(Math.random() * 3) + 1) % scale.length;
    };

    playTone();
    this.loopInterval = window.setInterval(playTone, 1100);
  }
}

export const soundEngine = new SoundEngine();
