/**
 * particles.js
 * Twinkling stars, glowing bokeh lights, floating hearts, sakura petals,
 * gentle rain, heart bursts, and giant heart-of-hearts mosaic.
 */
(function (global) {
  'use strict';

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function drawHeartPath(ctx, x, y, size) {
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.15, x, y + size);
    ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.15, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
  }

  class ParticleEngine {
    constructor(skyCanvas, fxCanvas) {
      this.skyCanvas = skyCanvas;
      this.fxCanvas = fxCanvas;
      this.skyCtx = skyCanvas.getContext('2d');
      this.fxCtx = fxCanvas.getContext('2d');

      this.width = 0;
      this.height = 0;
      this.isMobile = false;
      this.dpr = 1;

      this.stars = [];
      this.bokeh = [];
      this.hearts = [];
      this.petals = [];
      this.rain = [];
      this.bursts = [];
      this.mosaicParticles = [];

      this.mode = {
        stars: true,
        bokeh: true,
        heartsRate: 0.45, // 0..2.5
        sakuraRate: 0,
        rain: false,
        mosaicActive: false
      };

      this.rafId = null;
      this.lastTime = 0;

      this.resize();
      global.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.width = global.innerWidth;
      this.height = global.innerHeight;
      this.isMobile = this.width < 720;
      this.dpr = Math.min(global.devicePixelRatio || 1, this.isMobile ? 1.5 : 2);

      [this.skyCanvas, this.fxCanvas].forEach((c) => {
        c.width = Math.floor(this.width * this.dpr);
        c.height = Math.floor(this.height * this.dpr);
        c.style.width = `${this.width}px`;
        c.style.height = `${this.height}px`;
      });

      this.skyCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.fxCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      this.initAmbient();
      if (this.mode.mosaicActive) {
        this.buildGiantHeartMosaic();
      }
    }

    initAmbient() {
      const maxStars = this.isMobile ? 75 : 130;
      const starCount = Math.min(maxStars, Math.floor((this.width * this.height) / 11000));
      this.stars = Array.from({ length: starCount }, () => ({
        x: rand(0, this.width),
        y: rand(0, this.height * 0.78),
        r: rand(0.6, 2.1),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.8, 2.2),
        hue: Math.random() < 0.25 ? '#ffd6e6' : Math.random() < 0.3 ? '#ffeab6' : '#ffffff'
      }));

      const maxBokeh = this.isMobile ? 14 : 26;
      const bokehCount = Math.min(maxBokeh, Math.floor(this.width / 45));
      const palette = ['rgba(255,140,185,0.18)', 'rgba(255,77,136,0.15)', 'rgba(255,220,235,0.14)', 'rgba(255,210,160,0.12)'];
      this.bokeh = Array.from({ length: bokehCount }, () => ({
        x: rand(0, this.width),
        y: rand(0, this.height),
        r: rand(16, 56),
        vx: rand(-10, 10),
        vy: rand(-14, -4),
        color: palette[Math.floor(Math.random() * palette.length)]
      }));

      const rainCount = this.isMobile ? 60 : 110;
      this.rain = Array.from({ length: rainCount }, () => ({
        x: rand(0, this.width),
        y: rand(0, this.height),
        len: rand(12, 24),
        speed: rand(480, 680)
      }));
    }

    setMode(nextMode = {}) {
      Object.assign(this.mode, nextMode);
      if (nextMode.mosaicActive === true) {
        this.buildGiantHeartMosaic();
      } else if (nextMode.mosaicActive === false) {
        this.mosaicParticles = [];
      }
    }

    spawnHeart(opts = {}) {
      const palette = ['#ff6b9d', '#ff477e', '#ff9ebb', '#ffd1e3', '#ff2e63'];
      const size = opts.size || rand(10, 22);
      this.hearts.push({
        x: opts.x !== undefined ? opts.x : rand(20, this.width - 20),
        y: opts.y !== undefined ? opts.y : this.height + 20,
        vx: rand(-14, 14),
        vy: opts.vy || rand(-58, -26),
        size,
        alpha: rand(0.55, 0.95),
        swayPhase: rand(0, Math.PI * 2),
        swayAmp: rand(10, 26),
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }

    spawnPetal() {
      const colors = ['#ffb3c6', '#ffc8dd', '#ff9ebb', '#ffe5ec'];
      this.petals.push({
        x: rand(-40, this.width + 40),
        y: -20,
        vx: rand(18, 48),
        vy: rand(42, 85),
        size: rand(6, 11),
        angle: rand(0, Math.PI * 2),
        spin: rand(-2.2, 2.2),
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: rand(0.65, 0.95)
      });
    }

    triggerHeartBurst(cx = this.width / 2, cy = this.height * 0.48, count = 65) {
      const palette = ['#ff4d88', '#ff7aa8', '#ffb3c6', '#ff2e63', '#ffe0eb', '#ffd166'];
      for (let i = 0; i < count; i++) {
        const angle = rand(0, Math.PI * 2);
        const speed = rand(90, 360);
        this.bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - rand(30, 110),
          size: rand(10, 24),
          life: 1,
          decay: rand(0.32, 0.62),
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    }

    buildGiantHeartMosaic() {
      const cx = this.width / 2;
      const cy = this.height * (this.isMobile ? 0.34 : 0.36);
      const scale = Math.min(this.width, this.height) * (this.isMobile ? 0.0105 : 0.0115);
      const total = this.isMobile ? 140 : 240;
      const palette = ['#ff477e', '#ff7096', '#ff85a1', '#fbb1bd', '#ff2e63', '#ffe0eb'];

      this.mosaicParticles = [];
      for (let i = 0; i < total; i++) {
        const t = (i / total) * Math.PI * 2;
        // Parametric heart curve
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        // Add slight inner fill jitter for richness
        const fillFactor = Math.random() < 0.35 ? rand(0.45, 0.92) : rand(0.95, 1.04);
        const tx = cx + hx * scale * fillFactor;
        const ty = cy + hy * scale * fillFactor;

        this.mosaicParticles.push({
          x: rand(cx - 180, cx + 180),
          y: rand(this.height * 0.65, this.height + 40),
          tx,
          ty,
          size: rand(7, 13),
          phase: rand(0, Math.PI * 2),
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    }

    start() {
      if (this.rafId) return;
      this.lastTime = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, (now - this.lastTime) / 1000);
        this.lastTime = now;
        this.update(dt, now / 1000);
        this.render(now / 1000);
        this.rafId = global.requestAnimationFrame(loop);
      };
      this.rafId = global.requestAnimationFrame(loop);
    }

    update(dt, timeSec) {
      // Bokeh drift
      for (const b of this.bokeh) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < -b.r) {
          b.y = this.height + b.r;
          b.x = rand(0, this.width);
        }
        if (b.x < -b.r) b.x = this.width + b.r;
        if (b.x > this.width + b.r) b.x = -b.r;
      }

      // Spawn floating hearts
      if (this.mode.heartsRate > 0 && Math.random() < this.mode.heartsRate * dt * 5.2) {
        this.spawnHeart();
      }

      for (let i = this.hearts.length - 1; i >= 0; i--) {
        const h = this.hearts[i];
        h.y += h.vy * dt;
        h.x += (h.vx + Math.sin(timeSec * 1.8 + h.swayPhase) * h.swayAmp) * dt;
        if (h.y < -40) {
          this.hearts.splice(i, 1);
        }
      }

      // Spawn sakura petals
      if (this.mode.sakuraRate > 0 && Math.random() < this.mode.sakuraRate * dt * 10) {
        this.spawnPetal();
      }

      for (let i = this.petals.length - 1; i >= 0; i--) {
        const p = this.petals[i];
        p.x += (p.vx + Math.sin(timeSec * 2 + p.angle) * 18) * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        if (p.y > this.height + 25 || p.x > this.width + 60) {
          this.petals.splice(i, 1);
        }
      }

      // Rain
      if (this.mode.rain) {
        for (const r of this.rain) {
          r.y += r.speed * dt;
          r.x -= r.speed * 0.14 * dt;
          if (r.y > this.height) {
            r.y = -20;
            r.x = rand(0, this.width + 100);
          }
        }
      }

      // Bursts
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 170 * dt; // soft gravity
        b.vx *= 0.985;
        b.life -= b.decay * dt;
        if (b.life <= 0) {
          this.bursts.splice(i, 1);
        }
      }

      // Giant Heart Mosaic easing
      if (this.mode.mosaicActive) {
        for (const m of this.mosaicParticles) {
          m.x += (m.tx - m.x) * Math.min(1, dt * 2.4);
          m.y += (m.ty - m.y) * Math.min(1, dt * 2.4);
        }
      }
    }

    render(timeSec) {
      const sCtx = this.skyCtx;
      const fCtx = this.fxCtx;

      sCtx.clearRect(0, 0, this.width, this.height);
      fCtx.clearRect(0, 0, this.width, this.height);

      // Stars
      if (this.mode.stars) {
        for (const s of this.stars) {
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase));
          sCtx.globalAlpha = twinkle;
          sCtx.fillStyle = s.hue;
          sCtx.beginPath();
          sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          sCtx.fill();
        }
        sCtx.globalAlpha = 1;
      }

      // Bokeh
      if (this.mode.bokeh) {
        for (const b of this.bokeh) {
          sCtx.fillStyle = b.color;
          sCtx.beginPath();
          sCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          sCtx.fill();
        }
      }

      // Rain
      if (this.mode.rain) {
        fCtx.strokeStyle = 'rgba(195, 220, 255, 0.38)';
        fCtx.lineWidth = 1.2;
        fCtx.beginPath();
        for (const r of this.rain) {
          fCtx.moveTo(r.x, r.y);
          fCtx.lineTo(r.x - r.len * 0.14, r.y + r.len);
        }
        fCtx.stroke();
      }

      // Sakura Petals
      for (const p of this.petals) {
        fCtx.save();
        fCtx.translate(p.x, p.y);
        fCtx.rotate(p.angle);
        fCtx.globalAlpha = p.alpha;
        fCtx.fillStyle = p.color;
        fCtx.beginPath();
        fCtx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        fCtx.fill();
        fCtx.restore();
      }

      // Floating Glowing Hearts
      for (const h of this.hearts) {
        fCtx.save();
        fCtx.globalAlpha = h.alpha;
        if (!this.isMobile) {
          fCtx.shadowColor = h.color;
          fCtx.shadowBlur = 12;
        }
        fCtx.fillStyle = h.color;
        drawHeartPath(fCtx, h.x, h.y, h.size);
        fCtx.fill();
        fCtx.restore();
      }

      // Burst Hearts
      for (const b of this.bursts) {
        fCtx.save();
        fCtx.globalAlpha = Math.max(0, b.life);
        if (!this.isMobile) {
          fCtx.shadowColor = b.color;
          fCtx.shadowBlur = 14;
        }
        fCtx.fillStyle = b.color;
        drawHeartPath(fCtx, b.x, b.y, b.size);
        fCtx.fill();
        fCtx.restore();
      }

      // Giant Heart of Hearts Mosaic
      if (this.mode.mosaicActive) {
        const pulse = 1 + 0.04 * Math.sin(timeSec * 2.5);
        const cx = this.width / 2;
        const cy = this.height * (this.isMobile ? 0.34 : 0.36);
        for (const m of this.mosaicParticles) {
          const px = cx + (m.x - cx) * pulse;
          const py = cy + (m.y - cy) * pulse;
          const shimmer = 0.65 + 0.35 * Math.sin(timeSec * 3 + m.phase);
          fCtx.save();
          fCtx.globalAlpha = shimmer;
          if (!this.isMobile) {
            fCtx.shadowColor = m.color;
            fCtx.shadowBlur = 8;
          }
          fCtx.fillStyle = m.color;
          drawHeartPath(fCtx, px, py - m.size / 2, m.size);
          fCtx.fill();
          fCtx.restore();
        }
      }
    }
  }

  global.ParticleEngine = ParticleEngine;
})(window);
