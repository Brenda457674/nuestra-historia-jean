/**
 * scenes.js
 * 5-Scene Cinematic Romantic Movie Director for Brenda & Jean
 */
(function (global) {
  'use strict';

  class MovieDirector {
    constructor({ stage, cameraRig, characters, particles, audio, ui }) {
      this.stage = stage;
      this.cameraRig = cameraRig;
      this.characters = characters;
      this.particles = particles;
      this.audio = audio;
      this.ui = ui;

      this.currentScene = 0;
      this.timers = [];
      this.isStopped = false;
    }

    clearTimers() {
      for (const id of this.timers) {
        global.clearTimeout(id);
      }
      this.timers = [];
    }

    schedule(fn, delayMs) {
      const id = global.setTimeout(() => {
        if (!this.isStopped) fn();
      }, delayMs);
      this.timers.push(id);
      return id;
    }

    setTheme({ theme = 'night', sakura = false, cameraPan = false, cameraZoom = '' }) {
      this.stage.setAttribute('data-theme', theme);
      this.stage.setAttribute('data-sakura', sakura ? 'true' : 'false');
      this.stage.classList.toggle('camera-pan', cameraPan);

      this.cameraRig.classList.remove('zoom-in', 'pull-back');
      if (cameraZoom) {
        this.cameraRig.classList.add(cameraZoom);
      }
    }

    showMomentChip(text) {
      if (!text) {
        this.ui.momentChip.classList.add('hidden');
        this.ui.momentChip.textContent = '';
        return;
      }
      this.ui.momentChip.textContent = text;
      this.ui.momentChip.classList.remove('hidden');
    }

    setNarrative(lines, staggerMs = 1500) {
      const box = this.ui.narrativeBox;
      const content = this.ui.narrativeContent;
      box.classList.remove('hidden-box');
      content.innerHTML = '';

      lines.forEach((item, idx) => {
        const p = document.createElement('p');
        p.className = 'narrative-line';
        if (typeof item === 'object') {
          p.textContent = item.text;
          if (item.highlight) p.classList.add('highlight');
        } else {
          p.textContent = item;
        }
        content.appendChild(p);

        this.schedule(() => {
          p.classList.add('visible');
        }, 120 + idx * staggerMs);
      });
    }

    /**
     * Displays multi-part messages sequentially in 1-2 line cinematic stanzas
     * so subtitles never cover the characters or finale button.
     */
    setNarrativeSequence(stanzas, intervalMs = 3000) {
      stanzas.forEach((lines, idx) => {
        this.schedule(() => {
          this.setNarrative(lines, 550);
        }, idx * intervalMs);
      });
    }

    updateProgress(sceneNum, title) {
      this.ui.sceneTitleText.textContent = title;
      this.ui.sceneBadge.textContent = `Escena ${sceneNum} / 10`;
      this.ui.progressFill.style.width = `${(sceneNum / 10) * 100}%`;

      this.ui.progressDots.forEach((dot) => {
        const n = Number(dot.dataset.scene);
        dot.classList.toggle('active', n === sceneNum);
        dot.classList.toggle('done', n < sceneNum);
      });

      this.ui.btnPrev.disabled = sceneNum <= 1;
      this.ui.btnNext.disabled = sceneNum >= 10;
    }

    playScene(sceneNum) {
      this.clearTimers();
      this.isStopped = false;
      this.currentScene = sceneNum;

      // Reset transient overlays & props
      this.ui.sharedUmbrella.classList.add('hidden');
      this.ui.coupleHeartAura.classList.add('hidden');
      this.ui.finaleActions.classList.add('hidden');
      this.ui.surpriseOverlay.classList.add('hidden');
      this.ui.pinkGlowOverlay.classList.remove('active');
      if (this.ui.weddingArch) this.ui.weddingArch.classList.add('hidden');
      if (this.ui.cozyHome) this.ui.cozyHome.classList.add('hidden');
      this.characters.hideAmity();
      this.showMomentChip('');
      this.particles.setMode({ mosaicActive: false, rain: false, sakuraRate: 0, heartsRate: 0.45 });

      if (sceneNum > 1) {
        this.audio.playSceneChime();
      }

      switch (sceneNum) {
        case 1:
          this.runScene1();
          break;
        case 2:
          this.runScene2();
          break;
        case 3:
          this.runScene3();
          break;
        case 4:
          this.runScene4();
          break;
        case 5:
          this.runScene5();
          break;
        case 6:
          this.runScene6();
          break;
        case 7:
          this.runScene7();
          break;
        case 8:
          this.runScene8();
          break;
        case 9:
          this.runScene9();
          break;
        case 10:
          this.runScene10();
          break;
        default:
          this.runScene1();
      }
    }

    /* =====================================================================
       ESCENA 1: DOS CAMINOS QUE SE ENCUENTRAN
       ===================================================================== */
    runScene1() {
      this.updateProgress(1, 'Escena 1: Dos caminos que se encuentran');
      this.setTheme({ theme: 'night', sakura: false, cameraPan: false });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 0.35, sakuraRate: 0, rain: false });

      // Start on opposite sides (responsive for mobile & desktop)
      const startOffset = Math.min(240, Math.round(global.innerWidth * 0.42));
      this.characters.setCouple({
        brenda: { x: -startOffset, walking: true },
        jean: { x: startOffset, walking: true, faceLeft: true }
      });

      this.setNarrative([
        'Todo comenzó con dos caminos que terminaron encontrándose.'
      ]);

      // Walk toward center
      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: -48, walking: true },
          jean: { x: 48, walking: true, faceLeft: true }
        });
      }, 220);

      // Meet, stop walking, look at each other & smile
      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: -46, walking: false, mood: 'happy', blushStrong: true },
          jean: { x: 46, walking: false, faceLeft: true, mood: 'happy', blushStrong: true }
        });
        this.particles.setMode({ heartsRate: 1.4 });
        this.particles.triggerHeartBurst(global.innerWidth / 2, global.innerHeight * 0.52, 20);
        this.audio.playHeartChime();
      }, 2600);

      // Auto advance to Scene 2
      this.schedule(() => this.playScene(2), 7600);
    }

    /* =====================================================================
       ESCENA 2: TOMADOS DE LA MANO
       ===================================================================== */
    runScene2() {
      this.updateProgress(2, 'Escena 2: Tomados de la mano');
      this.setTheme({ theme: 'sakura', sakura: true, cameraPan: true, cameraZoom: 'zoom-in' });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.1, sakuraRate: 1.3, rain: false });

      // Step closer & hold hands
      this.characters.setCouple({
        brenda: { x: -34, pose: 'hold-hand', mood: 'happy', blushStrong: true },
        jean: { x: 34, pose: 'hold-hand', mood: 'happy', blushStrong: true }
      });

      this.setNarrative([
        { text: 'Desde aquel 14 de abril de 2023 comenzó nuestra historia.', highlight: true }
      ]);

      // Walk together hand-in-hand through the sakura garden
      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: -10, walking: true, pose: 'hold-hand', mood: 'happy', blushStrong: true },
          jean: { x: 56, walking: true, pose: 'hold-hand', mood: 'happy', blushStrong: true }
        });
        this.audio.playHeartChime();
      }, 900);

      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: 18, walking: true, pose: 'hold-hand', mood: 'happy', blushStrong: true },
          jean: { x: 84, walking: true, pose: 'hold-hand', mood: 'happy', blushStrong: true }
        });
      }, 3600);

      this.schedule(() => this.playScene(3), 8200);
    }

    /* =====================================================================
       ESCENA 3: NUESTROS MOMENTOS (6 animated vignettes)
       ===================================================================== */
    runScene3() {
      this.updateProgress(3, 'Escena 3: Nuestros momentos');
      this.setNarrative([
        'No todo tiene que ser perfecto. Lo bonito es seguir compartiendo momentos, aprendiendo y creciendo juntos.'
      ]);

      // 1. Walking under sakura
      this.setTheme({ theme: 'sakura', sakura: true, cameraPan: true });
      this.particles.setMode({ heartsRate: 0.85, sakuraRate: 1.5, rain: false });
      this.showMomentChip('🌸 Caminando juntos bajo flores de cerezo');
      this.characters.setCouple({
        brenda: { x: -28, walking: true, pose: 'hold-hand', mood: 'happy' },
        jean: { x: 38, walking: true, pose: 'hold-hand', mood: 'happy' }
      });

      // 2. Sitting looking at the stars
      this.schedule(() => {
        this.setTheme({ theme: 'night', sakura: false, cameraPan: false, cameraZoom: 'zoom-in' });
        this.particles.setMode({ heartsRate: 0.65, sakuraRate: 0, rain: false });
        this.showMomentChip('✨ Sentados mirando las estrellas');
        this.characters.setCouple({
          brenda: { x: -32, y: 24, pose: 'sit', blushStrong: true },
          jean: { x: 34, y: 24, pose: 'sit', blushStrong: true }
        });
      }, 3000);

      // 3. Jean hugging Brenda
      this.schedule(() => {
        this.setTheme({ theme: 'love', sakura: false, cameraPan: false, cameraZoom: 'zoom-in' });
        this.particles.setMode({ heartsRate: 1.4, sakuraRate: 0.4, rain: false });
        this.showMomentChip('🤍 Jean abrazando a Brenda');
        this.characters.setCouple({
          brenda: { x: -16, pose: 'hug', mood: 'happy', blushStrong: true },
          jean: { x: 18, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
        });
        this.audio.playHeartChime();
      }, 6000);

      // 4. Brenda resting her head on Jean's shoulder
      this.schedule(() => {
        this.showMomentChip('💗 Apoyando mi cabeza en tu hombro');
        this.characters.setCouple({
          brenda: { x: -22, pose: 'hold-hand', headTilt: 'right', mood: 'happy', blushStrong: true },
          jean: { x: 24, pose: 'hold-hand', headTilt: 'left', mood: 'happy', blushStrong: true }
        });
      }, 9000);

      // 5. Laughing and playing together
      this.schedule(() => {
        this.setTheme({ theme: 'sakura', sakura: true, cameraPan: false });
        this.particles.setMode({ heartsRate: 1.1, sakuraRate: 1.1, rain: false });
        this.showMomentChip('😄 Riéndonos y jugando juntos');
        this.characters.setCouple({
          brenda: { x: -46, pose: 'play', mood: 'laugh', blushStrong: true },
          jean: { x: 46, pose: 'play', faceLeft: true, mood: 'laugh', blushStrong: true }
        });
      }, 12000);

      // 6. Walking under soft rain sharing an umbrella
      this.schedule(() => {
        this.setTheme({ theme: 'rain', sakura: false, cameraPan: true });
        this.particles.setMode({ heartsRate: 0.7, sakuraRate: 0, rain: true });
        this.showMomentChip('☔ Caminando bajo la lluvia con nuestro paraguas');
        this.ui.sharedUmbrella.classList.remove('hidden');
        this.characters.setCouple({
          brenda: { x: -22, walking: true, pose: 'hold-hand', mood: 'happy', blushStrong: true },
          jean: { x: 30, walking: true, pose: 'umbrella', mood: 'happy', blushStrong: true }
        });
      }, 15000);

      this.schedule(() => this.playScene(4), 19200);
    }

    /* =====================================================================
       ESCENA 4: GRACIAS POR MI AMOR
       ===================================================================== */
    runScene4() {
      this.updateProgress(4, 'Escena 4: Gracias por mi amor');
      this.setTheme({ theme: 'love', sakura: false, cameraPan: false, cameraZoom: 'zoom-in' });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.9, sakuraRate: 0, rain: false });

      // Face to face, Jean holds Brenda's hands
      this.characters.setCouple({
        brenda: { x: -34, pose: 'hold-hand', mood: 'happy', blushStrong: true },
        jean: { x: 34, pose: 'hold-hand', faceLeft: true, mood: 'happy', blushStrong: true }
      });

      this.setNarrativeSequence([
        ['Mi corazón volvió a confiar en ti.'],
        ['Gracias por demostrarme que me amas, por tus detalles, por esforzarte y por gastar tu dinero en mí.'],
        ['Cada detalle, cada esfuerzo y cada cosa que haces me demuestra que estoy en tu corazón y que soy importante para ti.'],
        [{ text: 'Gracias por hacerme sentir amada, querida y especial.', highlight: true }]
      ], 3200);

      // Tender hug + beating heart above them + hearts filling the stage
      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: -16, pose: 'hug', mood: 'happy', blushStrong: true },
          jean: { x: 18, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
        });
        this.ui.coupleHeartAura.classList.remove('hidden');
        this.particles.setMode({ heartsRate: 2.5 });
        this.particles.triggerHeartBurst(global.innerWidth / 2, global.innerHeight * 0.45, 35);
        this.audio.playHeartChime();
      }, 2800);

      this.schedule(() => this.playScene(5), 13500);
    }

    /* =====================================================================
       ESCENA 5: NUESTRO MATRIMONIO 💍 (Futuro soñado)
       ===================================================================== */
    runScene5() {
      this.updateProgress(5, 'Escena 5: Nuestro matrimonio 💍');
      this.setTheme({ theme: 'wedding', sakura: true, cameraPan: false });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.2, sakuraRate: 1.1, rain: false });
      if (this.ui.weddingArch) this.ui.weddingArch.classList.remove('hidden');

      const startOffset = Math.min(180, Math.round(global.innerWidth * 0.34));
      this.characters.setCouple({
        brenda: { x: -startOffset, walking: true, outfit: 'wedding', mood: 'happy' },
        jean: { x: startOffset, walking: true, faceLeft: true, outfit: 'wedding', mood: 'happy' }
      });

      this.setNarrative([
        { text: 'Algún día quiero caminar hacia ti y elegirte para toda la vida.', highlight: true }
      ]);

      // Walk toward the floral altar & hold hands
      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: -34, pose: 'hold-hand', outfit: 'wedding', mood: 'happy', blushStrong: true },
          jean: { x: 34, pose: 'hold-hand', faceLeft: true, outfit: 'wedding', mood: 'happy', blushStrong: true }
        });
        this.showMomentChip('💍 Intercambiando nuestros anillos');
        this.audio.playHeartChime();
      }, 2400);

      // Warm embrace with glowing hearts
      this.schedule(() => {
        this.setTheme({ theme: 'wedding', sakura: true, cameraZoom: 'zoom-in' });
        this.characters.setCouple({
          brenda: { x: -16, pose: 'hug', outfit: 'wedding', mood: 'happy', blushStrong: true },
          jean: { x: 18, pose: 'hug', faceLeft: true, outfit: 'wedding', mood: 'happy', blushStrong: true }
        });
        this.particles.triggerHeartBurst(global.innerWidth / 2, global.innerHeight * 0.45, 36);
        this.audio.playBurstChime();
      }, 5400);

      this.schedule(() => this.playScene(6), 9800);
    }

    /* =====================================================================
       ESCENA 6: NUESTRO HOGAR 🏡
       ===================================================================== */
    runScene6() {
      this.updateProgress(6, 'Escena 6: Nuestro hogar 🏡');
      this.setTheme({ theme: 'home', sakura: false, cameraPan: false });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 0.9, sakuraRate: 0, rain: false });
      if (this.ui.cozyHome) this.ui.cozyHome.classList.remove('hidden');

      this.setNarrative([
        'Quiero construir contigo un hogar lleno de amor, tranquilidad, risas y muchos recuerdos.'
      ]);

      // Arriving home hand in hand
      this.showMomentChip('🏡 Llegando juntos a nuestro hogar');
      this.characters.setCouple({
        brenda: { x: -34, walking: true, pose: 'hold-hand', mood: 'happy' },
        jean: { x: 34, walking: true, pose: 'hold-hand', mood: 'happy' }
      });

      // Decorating together
      this.schedule(() => {
        this.showMomentChip('✨ Decorando juntos nuestro hogar');
        this.characters.setCouple({
          brenda: { x: -42, pose: 'play', mood: 'happy', blushStrong: true },
          jean: { x: 42, pose: 'play', faceLeft: true, mood: 'happy', blushStrong: true }
        });
      }, 2800);

      // Cooking & laughing
      this.schedule(() => {
        this.showMomentChip('🍳 Cocinando y riéndonos juntos');
        this.characters.setCouple({
          brenda: { x: -38, pose: 'play', mood: 'laugh', blushStrong: true },
          jean: { x: 38, pose: 'play', faceLeft: true, mood: 'laugh', blushStrong: true }
        });
        this.audio.playHeartChime();
      }, 5600);

      // Hugging on the sofa
      this.schedule(() => {
        this.setTheme({ theme: 'home', cameraZoom: 'zoom-in' });
        this.showMomentChip('🛋️ Abrazándonos en el sofá');
        this.characters.setCouple({
          brenda: { x: -18, y: 14, pose: 'hug', mood: 'happy', blushStrong: true },
          jean: { x: 20, y: 14, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
        });
      }, 8400);

      // Looking out the window together
      this.schedule(() => {
        this.setTheme({ theme: 'home' });
        this.showMomentChip('🌙 Mirando por la ventana de nuestra casa');
        this.characters.setCouple({
          brenda: { x: -24, pose: 'hold-hand', headTilt: 'right', mood: 'happy', blushStrong: true },
          jean: { x: 26, pose: 'hold-hand', headTilt: 'left', mood: 'happy', blushStrong: true }
        });
      }, 11200);

      this.schedule(() => this.playScene(7), 14400);
    }

    /* =====================================================================
       ESCENA 7: UN NUEVO COMIENZO 🤰
       ===================================================================== */
    runScene7() {
      this.updateProgress(7, 'Escena 7: Un nuevo comienzo 🤰');
      this.setTheme({ theme: 'warm', sakura: false, cameraZoom: 'zoom-in' });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.5, sakuraRate: 0, rain: false });

      this.setNarrative([
        'Y si la vida nos regala la oportunidad de formar una familia, será uno de los sueños más bonitos que podremos compartir.'
      ]);

      // Pregnant Brenda with Jean embracing her from behind and hands on belly
      this.characters.setCouple({
        brenda: { x: -12, pregnant: true, mood: 'happy', blushStrong: true },
        jean: { x: 26, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
      });

      // Jean gives a tender forehead kiss
      this.schedule(() => {
        this.showMomentChip('🤍 Un besito en la frente lleno de amor');
        this.characters.setCouple({
          brenda: { x: -12, pregnant: true, headTilt: 'right', mood: 'happy', blushStrong: true },
          jean: { x: 18, pose: 'hug', faceLeft: true, headTilt: 'left', mood: 'happy', blushStrong: true }
        });
        this.ui.coupleHeartAura.classList.remove('hidden');
        this.particles.triggerHeartBurst(global.innerWidth / 2, global.innerHeight * 0.45, 28);
        this.audio.playHeartChime();
      }, 3000);

      this.schedule(() => this.playScene(8), 8800);
    }

    /* =====================================================================
       ESCENA 8: NUESTRA PEQUEÑA AMITY 👶
       ===================================================================== */
    runScene8() {
      this.updateProgress(8, 'Escena 8: Nuestra pequeña Amity 👶');
      this.setTheme({ theme: 'sakura', sakura: true, cameraPan: false });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.3, sakuraRate: 1.0, rain: false });

      this.setNarrative([
        { text: 'Y quizás algún día nuestra pequeña Amity llegue a llenar nuestro hogar de risas, ternura y muchísimo amor.', highlight: true }
      ]);

      // 1. Brenda holding Amity in her arms while Jean hugs them
      this.showMomentChip('👶 Nuestra pequeña Amity en nuestros brazos');
      this.characters.setCouple({
        brenda: { x: -24, pose: 'hug', mood: 'happy', blushStrong: true },
        jean: { x: 28, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true },
        amity: { x: -6, y: -42, scale: 0.85, mood: 'happy', blushStrong: true }
      });

      // 2. All three walking holding hands through a garden
      this.schedule(() => {
        this.setTheme({ theme: 'sakura', sakura: true, cameraPan: true });
        this.showMomentChip('🌸 Caminando los tres tomados de la mano');
        this.characters.setCouple({
          brenda: { x: -68, walking: true, pose: 'hold-hand', mood: 'happy' },
          amity: { x: 0, walking: true, mood: 'happy', blushStrong: true },
          jean: { x: 68, walking: true, pose: 'hold-hand', mood: 'happy' }
        });
      }, 3200);

      // 3. Jean carrying Amity + Brenda hugging her little one
      this.schedule(() => {
        this.setTheme({ theme: 'sakura', sakura: true, cameraPan: false });
        this.showMomentChip('💖 Jean cargando a Amity y Brenda abrazándola');
        this.characters.setCouple({
          brenda: { x: -46, pose: 'hug', mood: 'happy', blushStrong: true },
          jean: { x: 42, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true },
          amity: { x: 24, y: -56, scale: 0.85, mood: 'laugh', blushStrong: true }
        });
        this.audio.playHeartChime();
      }, 6400);

      // 4. All three playing together -> Family hug
      this.schedule(() => {
        this.showMomentChip('😄 Jugando juntos y un gran abrazo familiar');
        this.characters.setCouple({
          brenda: { x: -44, pose: 'play', mood: 'laugh', blushStrong: true },
          amity: { x: 0, pose: 'play', mood: 'laugh', blushStrong: true },
          jean: { x: 44, pose: 'play', faceLeft: true, mood: 'laugh', blushStrong: true }
        });
      }, 9400);

      this.schedule(() => {
        this.setTheme({ theme: 'sakura', sakura: true, cameraZoom: 'zoom-in' });
        this.characters.setCouple({
          brenda: { x: -26, pose: 'hug', mood: 'happy', blushStrong: true },
          amity: { x: 0, mood: 'happy', blushStrong: true },
          jean: { x: 28, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
        });
        this.particles.triggerHeartBurst(global.innerWidth / 2, global.innerHeight * 0.48, 30);
      }, 12200);

      this.schedule(() => this.playScene(9), 15400);
    }

    /* =====================================================================
       ESCENA 9: NUESTRO SUEÑO ❤️
       ===================================================================== */
    runScene9() {
      this.updateProgress(9, 'Escena 9: Nuestro sueño ❤️');
      this.setTheme({ theme: 'night', sakura: false, cameraZoom: 'zoom-in' });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.8, sakuraRate: 0, rain: false });

      // Brenda, Jean and Amity hugging under a starry sky
      this.characters.setCouple({
        brenda: { x: -24, pose: 'hug', mood: 'happy', blushStrong: true },
        amity: { x: 0, mood: 'happy', blushStrong: true },
        jean: { x: 26, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
      });

      this.setNarrativeSequence([
        ['Este es el futuro que sueño contigo, Jean.'],
        ['No sé qué nos espera mañana, pero sé que hay muchos sueños que me gustaría cumplir a tu lado.'],
        ['Quiero seguir escribiendo nuestra historia contigo.'],
        [{ text: 'Te amo. ❤️', highlight: true }]
      ], 3000);

      // Camera slowly pulls back as hundreds of tiny hearts appear
      this.schedule(() => {
        this.setTheme({ theme: 'night', sakura: false, cameraZoom: 'pull-back' });
        this.particles.setMode({ mosaicActive: true, heartsRate: 2.2 });
        this.audio.playBurstChime();
      }, 3600);

      this.schedule(() => this.playScene(10), 13000);
    }

    /* =====================================================================
       ESCENA 10: NUESTRO FUTURO (Escena Final Original)
       ===================================================================== */
    runScene10() {
      this.updateProgress(10, 'Escena 10: Nuestro futuro');
      this.setTheme({ theme: 'sunset', sakura: false, cameraPan: true });
      this.particles.setMode({ stars: true, bokeh: true, heartsRate: 1.3, sakuraRate: 0.5, rain: false });

      // Holding hands walking toward sunset
      this.characters.setCouple({
        brenda: { x: -24, walking: true, pose: 'hold-hand', mood: 'happy' },
        jean: { x: 34, walking: true, pose: 'hold-hand', mood: 'happy' }
      });

      this.setNarrativeSequence([
        [{ text: 'Brenda & Jean ❤️', highlight: true }, 'Casi cuatro años de nuestra historia.'],
        ['Miles de recuerdos, momentos, aprendizajes y mucho amor.'],
        ['No quiero una historia perfecta. Quiero seguir construyendo nuestra historia contigo.'],
        ['Quiero seguir caminando a tu lado, cumplir nuestros sueños y compartir muchos momentos más.'],
        [{ text: 'Te amo muchísimo, Jean.', highlight: true }, { text: 'Gracias por ser parte de mi vida. ❤️', highlight: true }]
      ], 3200);

      // Camera slowly pulls back
      this.schedule(() => {
        this.setTheme({ theme: 'sunset', sakura: false, cameraPan: false, cameraZoom: 'pull-back' });
      }, 3200);

      // Stop, look at each other and hug
      this.schedule(() => {
        this.characters.setCouple({
          brenda: { x: -16, pose: 'hug', mood: 'happy', blushStrong: true },
          jean: { x: 18, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
        });
        this.audio.playHeartChime();
      }, 7200);

      // Giant heart formed by hundreds of tiny hearts
      this.schedule(() => {
        this.particles.setMode({ mosaicActive: true, heartsRate: 1.6 });
        this.audio.playBurstChime();
      }, 12200);

      // Show Interactive Surprise Button
      this.schedule(() => {
        this.ui.finaleActions.classList.remove('hidden');
      }, 15500);
    }

    triggerSurprise() {
      this.clearTimers();
      this.ui.finaleActions.classList.add('hidden');

      // Characters hug warmly
      this.characters.setCouple({
        brenda: { x: -14, pose: 'hug', mood: 'happy', blushStrong: true },
        jean: { x: 16, pose: 'hug', faceLeft: true, mood: 'happy', blushStrong: true }
      });

      // Screen illuminates in pink + heart explosion
      this.ui.pinkGlowOverlay.classList.add('active');
      this.particles.triggerHeartBurst(global.innerWidth / 2, global.innerHeight * 0.45, 95);
      this.audio.playBurstChime();

      this.schedule(() => {
        this.ui.surpriseOverlay.classList.remove('hidden');
      }, 950);
    }
  }

  global.MovieDirector = MovieDirector;
})(window);
