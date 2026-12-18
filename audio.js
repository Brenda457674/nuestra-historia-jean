/**
 * audio.js
 * Seamless Background Music ("Love U") & Delicate SFX Engine
 * No visible audio controls. Attempts autoplay on load, falls back
 * silently to the first user gesture ("Descubrir nuestra historia" or touch).
 */
(function (global) {
  'use strict';

  const TRACK_PATH = encodeURI(
    'public/music/Love U - Howl (Subtitulado al español) Boys Over flowers.mp3'
  );

  class RomanticAudioEngine {
    constructor() {
      this.audioEl = null;
      this.isStarted = false;
      this.targetVolume = 0.52;

      this.ctx = null;
      this.sfxGain = null;
    }

    initTrack() {
      if (this.audioEl) return this.audioEl;
      const el = document.getElementById('bg-music') || document.createElement('audio');
      el.src = TRACK_PATH;
      el.loop = true;
      el.preload = 'auto';
      el.volume = this.targetVolume;
      el.setAttribute('playsinline', '');
      this.audioEl = el;
      return el;
    }

    /**
     * Attempts to start the song automatically; silently ignores autoplay blocks.
     */
    tryAutoplay() {
      const el = this.initTrack();
      if (!el.paused && this.isStarted) return;

      try {
        const playPromise = el.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              this.isStarted = true;
            })
            .catch(() => {
              // Autoplay blocked by browser policy; will start on user interaction
            });
        } else {
          this.isStarted = true;
        }
      } catch (_) {
        // Silent fallback
      }
    }

    /**
     * Ensures the song is playing without restarting it if already running.
     */
    ensureMusicPlaying() {
      const el = this.initTrack();
      if (!el.paused) {
        this.isStarted = true;
        return;
      }

      try {
        const playPromise = el.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              this.isStarted = true;
            })
            .catch(() => {});
        } else {
          this.isStarted = true;
        }
      } catch (_) {
        // Silent fallback
      }
    }

    ensureSfxContext() {
      try {
        if (!this.ctx) {
          const AudioCtx = global.AudioContext || global.webkitAudioContext;
          if (!AudioCtx) return false;
          this.ctx = new AudioCtx();
          this.sfxGain = this.ctx.createGain();
          this.sfxGain.gain.value = 0.22;
          this.sfxGain.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx.state === 'running';
      } catch (_) {
        return false;
      }
    }

    playHeartChime() {
      if (!this.ensureSfxContext()) return;
      [880, 1046.5, 1318.5].forEach((freq, idx) => {
        this.playSfxBell(freq, 0.7, 0.08, idx * 0.075);
      });
    }

    playSceneChime() {
      if (!this.ensureSfxContext()) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        this.playSfxBell(freq, 1.0, 0.07, idx * 0.09);
      });
    }

    playBurstChime() {
      if (!this.ensureSfxContext()) return;
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
        this.playSfxBell(freq, 1.3, 0.09, idx * 0.065);
      });
    }

    playSfxBell(freq, duration, volume, delay = 0) {
      if (!this.ctx || !this.sfxGain) return;
      try {
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + duration + 0.04);
      } catch (_) {
        // Silent
      }
    }
  }

  global.RomanticAudio = new RomanticAudioEngine();
})(window);
