/**
 * app.js
 * Entry point: initializes audio, particles, characters, intro sequence,
 * movie director, and interactive controls.
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const skyCanvas = document.getElementById('sky-canvas');
    const fxCanvas = document.getElementById('fx-canvas');

    const introScreen = document.getElementById('intro-screen');
    const introLine1 = document.getElementById('intro-line-1');
    const introLine2 = document.getElementById('intro-line-2');
    const btnStart = document.getElementById('btn-start');

    const movieStage = document.getElementById('movie-stage');
    const cameraRig = document.getElementById('camera-rig');
    const sceneProgress = document.getElementById('scene-progress');

    const btnSurprise = document.getElementById('btn-surprise');
    const btnReplay = document.getElementById('btn-replay');
    const btnPrev = document.getElementById('btn-prev-scene');
    const btnNext = document.getElementById('btn-next-scene');
    const progressDots = Array.from(document.querySelectorAll('.p-dot'));

    const particles = new global.ParticleEngine(skyCanvas, fxCanvas);
    particles.start();

    const characters = new global.CharacterController(
      document.getElementById('brenda-actor'),
      document.getElementById('jean-actor'),
      document.getElementById('amity-actor')
    );

    const audio = global.RomanticAudio;

    const director = new global.MovieDirector({
      stage: movieStage,
      cameraRig,
      characters,
      particles,
      audio,
      ui: {
        narrativeBox: document.getElementById('narrative-box'),
        narrativeContent: document.getElementById('narrative-content'),
        sceneTitleText: document.getElementById('scene-title-text'),
        sceneBadge: document.getElementById('scene-badge'),
        progressFill: document.getElementById('progress-fill'),
        progressDots,
        momentChip: document.getElementById('moment-chip'),
        sharedUmbrella: document.getElementById('shared-umbrella'),
        coupleHeartAura: document.getElementById('couple-heart-aura'),
        weddingArch: document.getElementById('wedding-arch'),
        cozyHome: document.getElementById('cozy-home'),
        finaleActions: document.getElementById('finale-actions'),
        surpriseOverlay: document.getElementById('surprise-overlay'),
        pinkGlowOverlay: document.getElementById('pink-glow-overlay'),
        btnPrev,
        btnNext
      }
    });

    let introTimers = [];

    function clearIntroTimers() {
      introTimers.forEach((id) => global.clearTimeout(id));
      introTimers = [];
    }

    function runIntroSequence() {
      clearIntroTimers();

      // Reset intro classes
      introScreen.classList.remove('hidden', 'fade-out');
      introScreen.classList.add('active');
      introLine1.classList.remove('visible');
      introLine2.classList.remove('visible');
      btnStart.classList.remove('visible-btn');
      btnStart.classList.add('hidden-btn');

      movieStage.classList.add('hidden');
      movieStage.classList.remove('active');
      sceneProgress.classList.add('hidden');

      particles.setMode({
        stars: true,
        bokeh: true,
        heartsRate: 0.55,
        sakuraRate: 0,
        rain: false,
        mosaicActive: false
      });

      introTimers.push(global.setTimeout(() => {
        introLine1.classList.add('visible');
      }, 650));

      introTimers.push(global.setTimeout(() => {
        introLine2.classList.add('visible');
        audio.playHeartChime();
      }, 2800));

      introTimers.push(global.setTimeout(() => {
        btnStart.classList.remove('hidden-btn');
        btnStart.classList.add('visible-btn');
      }, 4200));
    }

    function startMovie() {
      clearIntroTimers();
      audio.ensureMusicPlaying();
      audio.playSceneChime();
      introScreen.classList.add('fade-out');

      global.setTimeout(() => {
        introScreen.classList.add('hidden');
        introScreen.classList.remove('active');

        movieStage.classList.remove('hidden');
        // Force reflow so transition applies cleanly
        void movieStage.offsetWidth;
        movieStage.classList.add('active');
        sceneProgress.classList.remove('hidden');

        director.playScene(1);
      }, 700);
    }

    // Attempt autoplay immediately on load
    audio.tryAutoplay();

    // Seamless gesture fallback for iOS, Android, and desktop if autoplay was blocked
    const unlockAudioOnGesture = () => {
      audio.ensureMusicPlaying();
      audio.ensureSfxContext();
    };
    document.addEventListener('pointerdown', unlockAudioOnGesture, { once: true, passive: true });
    document.addEventListener('touchstart', unlockAudioOnGesture, { once: true, passive: true });

    // Start movie button (also guarantees music starts if not already playing)
    btnStart.addEventListener('click', startMovie);

    // Scene navigation dots & prev/next
    progressDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = Number(dot.dataset.scene);
        if (target >= 1 && target <= 10) {
          director.playScene(target);
        }
      });
    });

    btnPrev.addEventListener('click', () => {
      if (director.currentScene > 1) {
        director.playScene(director.currentScene - 1);
      }
    });

    btnNext.addEventListener('click', () => {
      if (director.currentScene < 10) {
        director.playScene(director.currentScene + 1);
      }
    });

    // Interactive Finale Surprise
    btnSurprise.addEventListener('click', () => {
      director.triggerSurprise();
    });

    // Replay full story cleanly
    btnReplay.addEventListener('click', () => {
      director.clearTimers();
      director.isStopped = true;
      document.getElementById('pink-glow-overlay').classList.remove('active');
      document.getElementById('surprise-overlay').classList.add('hidden');
      runIntroSequence();
    });

    // Kick off intro on load
    runIntroSequence();
  });
})(window);
