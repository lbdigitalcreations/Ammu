/**
 * Romantic Music & Sound FX Engine
 * Pure Web Audio API synthesized romantic piano melody + Custom MP3 upload/playback
 */
class RomanticAudio {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.volume = 0.70;
    this.defaultSongUrl = 'assets/audio/Thaarame-Thaarame.mp3';
    this.defaultSongTitle = 'Thaarame Thaarame ❤️';
    this.songAudio = null;
    this.customAudio = null;
    this.isCustom = false;
    this.synthInterval = null;
    this.currentStep = 0;
    this.audioInitialized = false;

    // Romantic chord progression notes (Fmaj9 -> Dm9 -> Bbmaj7 -> C7sus4) for acoustic fallback
    this.chords = [
      // F major 9
      [174.61, 220.00, 261.63, 329.63, 349.23, 440.00, 523.25], 
      // D minor 9
      [146.83, 220.00, 261.63, 293.66, 349.23, 440.00, 587.33], 
      // Bb major 7 / 9
      [116.54, 174.61, 233.08, 293.66, 349.23, 466.16, 587.33], 
      // C sus / C9
      [130.81, 196.00, 261.63, 329.63, 392.00, 523.25, 659.25]
    ];

    this.initDefaultSong();
  }

  initDefaultSong() {
    try {
      const existingEl = document.getElementById('bg-music');
      if (existingEl) {
        this.songAudio = existingEl;
      } else {
        this.songAudio = new Audio('Thaarame-Thaarame-MassTamilan.io.mp3');
      }
      this.songAudio.loop = true;
      this.songAudio.volume = this.volume;
      this.songAudio.preload = 'auto';

      this.songAudio.addEventListener('error', () => {
        console.warn('Audio source failed, attempting fallback source...');
        if (this.songAudio && !this.songAudio.src.includes('assets/audio/Thaarame-Thaarame.mp3')) {
          this.songAudio.src = 'assets/audio/Thaarame-Thaarame.mp3';
          this.songAudio.load();
        }
      });
    } catch (e) {
      console.warn('Error creating audio element:', e);
    }
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.audioInitialized = true;
  }

  playPianoNote(freq, timeOffset = 0, duration = 3.0, strength = 0.18) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + timeOffset;

    // Dual oscillator for rich, warm acoustic bell/piano timbre
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2.002, now); // subtle harmonic sparkle

    // Filter to warm up sound
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + duration);

    // Envelope
    const effectiveGain = strength * this.volume;
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(effectiveGain, now + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(effectiveGain * 0.45, now + 0.6);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
  }

  playEnvelopeSound() {
    this.initContext();
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 chime
    notes.forEach((freq, idx) => {
      this.playPianoNote(freq, idx * 0.08, 1.2, 0.12);
    });
  }

  playBlowoutSound() {
    this.initContext();
    if (!this.ctx) return;
    // Gentle warm whoosh
    const bufferSize = this.ctx.sampleRate * 0.6;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(500, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.6);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.15 * this.volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  playCelebrationChime() {
    this.initContext();
    if (!this.ctx) return;
    const fanfare = [
      { f: 523.25, t: 0 },
      { f: 659.25, t: 0.15 },
      { f: 783.99, t: 0.3 },
      { f: 1046.50, t: 0.45 },
      { f: 1318.51, t: 0.7 }
    ];
    fanfare.forEach(item => {
      this.playPianoNote(item.f, item.t, 2.0, 0.22);
    });
  }

  startRomanticMelody() {
    if (this.synthInterval) clearInterval(this.synthInterval);
    let chordIdx = 0;

    const tick = () => {
      if (!this.isPlaying || this.isCustom) return;
      const currentChord = this.chords[chordIdx % this.chords.length];

      // Play bass note
      this.playPianoNote(currentChord[0], 0, 3.2, 0.22);
      // Play delicate arpeggio
      this.playPianoNote(currentChord[1], 0.25, 2.0, 0.14);
      this.playPianoNote(currentChord[2], 0.55, 2.0, 0.15);
      this.playPianoNote(currentChord[3], 0.85, 2.2, 0.16);
      this.playPianoNote(currentChord[4] || currentChord[2], 1.2, 2.4, 0.18);
      if (currentChord[5]) this.playPianoNote(currentChord[5], 1.55, 2.2, 0.15);
      if (currentChord[6]) this.playPianoNote(currentChord[6], 1.9, 2.6, 0.14);

      chordIdx++;
    };

    tick();
    this.synthInterval = setInterval(tick, 2400);
  }

  play() {
    this.initContext();
    this.isPlaying = true;

    // 1. If user uploaded a custom file, play that
    if (this.isCustom && this.customAudio) {
      this.customAudio.play().catch(e => console.log('Autoplay policy prevented:', e));
    } 
    // 2. Otherwise play default romantic hit song: Thaarame Thaarame!
    else if (this.songAudio) {
      this.songAudio.play()
        .then(() => {
          if (this.synthInterval) {
            clearInterval(this.synthInterval);
            this.synthInterval = null;
          }
        })
        .catch(e => {
          console.log('MP3 playback fallback to synth:', e);
          this.startRomanticMelody();
        });
    } 
    // 3. Fallback to synthesized melody
    else {
      this.startRomanticMelody();
    }
    this.updateUI();
  }

  pause() {
    this.isPlaying = false;
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.songAudio) {
      this.songAudio.pause();
    }
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  loadCustomFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (this.songAudio) {
      this.songAudio.pause();
    }
    this.customAudio = new Audio(url);
    this.customAudio.loop = true;
    this.customAudio.volume = this.volume;
    this.isCustom = true;

    const trackNameEl = document.getElementById('music-track-title');
    if (trackNameEl) {
      trackNameEl.textContent = file.name.replace(/\.[^/.]+$/, "");
    }

    if (this.isPlaying) {
      if (this.synthInterval) clearInterval(this.synthInterval);
      this.customAudio.play().catch(e => console.log('Autoplay prevented:', e));
    }
    this.updateUI();
  }

  switchToDefaultMelody() {
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.isCustom = false;
    const trackNameEl = document.getElementById('music-track-title');
    if (trackNameEl) {
      trackNameEl.textContent = this.defaultSongTitle;
    }
    if (this.isPlaying) {
      if (this.songAudio) {
        this.songAudio.play().catch(() => this.startRomanticMelody());
      } else {
        this.startRomanticMelody();
      }
    }
    this.updateUI();
  }

  setVolume(val) {
    this.volume = parseFloat(val);
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
    if (this.songAudio) {
      this.songAudio.volume = this.volume;
    }
  }

  updateUI() {
    const playBtn = document.getElementById('music-play-btn');
    const vinyl = document.getElementById('music-vinyl-disc');
    const wave = document.getElementById('music-equalizer');

    if (playBtn) {
      playBtn.innerHTML = this.isPlaying 
        ? '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>' 
        : '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      playBtn.setAttribute('title', this.isPlaying ? 'Pause Music' : 'Play Music');
    }
    if (vinyl) {
      if (this.isPlaying) {
        vinyl.classList.add('spinning');
      } else {
        vinyl.classList.remove('spinning');
      }
    }
    if (wave) {
      wave.classList.toggle('active', this.isPlaying);
    }
  }
}

window.RomanticAudio = RomanticAudio;
