/**
 * Romantic Particle & Celebration FX Engine
 * Floating rose petals, glowing bokeh orbs, heart bursts, confetti & fireworks
 */
class RomanticFX {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.petals = [];
    this.orbs = [];
    this.bursts = [];
    this.confettiPieces = [];
    this.fireworks = [];
    this.dpr = window.devicePixelRatio || 1;
    this.isRunning = true;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initPetals(28);
    this.initOrbs(20);
    this.bindClickBurst();
    this.loop();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
  }

  initPetals(count) {
    this.petals = [];
    for (let i = 0; i < count; i++) {
      this.petals.push(this.createPetal(true));
    }
  }

  createPetal(randomY = false) {
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -30,
      size: Math.random() * 12 + 10,
      speedY: Math.random() * 0.9 + 0.6,
      speedX: (Math.random() - 0.5) * 0.8,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.025,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.02 + 0.01,
      opacity: Math.random() * 0.4 + 0.45,
      color: Math.random() > 0.4 ? 'rgba(235, 75, 110,' : 'rgba(215, 38, 77,'
    };
  }

  initOrbs(count) {
    this.orbs = [];
    for (let i = 0; i < count; i++) {
      this.orbs.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 60 + 20,
        speedY: -(Math.random() * 0.3 + 0.1),
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.18 + 0.06,
        colorHue: Math.random() > 0.5 ? 345 : 38 // Rose pink or warm champagne gold
      });
    }
  }

  bindClickBurst() {
    window.addEventListener('click', (e) => {
      // Avoid triggering when clicking interactive controls that have their own animations
      if (e.target.closest('button, input, textarea, a, .clickable-seal')) return;
      this.spawnHeartBurst(e.clientX, e.clientY, 8);
    });
  }

  spawnHeartBurst(x, y, count = 12) {
    const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffd166', '#ff85a1'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + (Math.random() - 0.5) * 0.5;
      const speed = Math.random() * 4 + 2;
      this.bursts.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: Math.random() * 10 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
        life: 1,
        decay: Math.random() * 0.015 + 0.015,
        rotation: (Math.random() - 0.5) * 0.5
      });
    }
  }

  triggerConfetti(originX = this.width / 2, originY = this.height * 0.6, count = 100) {
    const colors = ['#e63946', '#ff758f', '#ffd166', '#f4a261', '#e76f51', '#f72585', '#b5179e', '#ffd700'];
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * (Math.random() * 1.4 - 1.2); // upward cone
      const speed = Math.random() * 12 + 6;
      this.confettiPieces.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        isRibbon: Math.random() > 0.4,
        isHeart: Math.random() > 0.7,
        gravity: 0.24,
        drag: 0.98,
        opacity: 1,
        decay: Math.random() * 0.008 + 0.006
      });
    }
  }

  triggerFireworks(count = 5) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const x = Math.random() * (this.width * 0.7) + (this.width * 0.15);
        const y = Math.random() * (this.height * 0.4) + (this.height * 0.1);
        this.createFireworkExplosion(x, y);
      }, i * 350);
    }
  }

  createFireworkExplosion(x, y) {
    const particleCount = 50;
    const baseColor = Math.floor(Math.random() * 60) + 330; // Pink-gold spectrum
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 1;
      this.fireworks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: `hsl(${baseColor + (Math.random() * 30 - 15)}, 90%, 65%)`,
        size: Math.random() * 3 + 1.5,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        gravity: 0.08
      });
    }
  }

  drawHeart(ctx, x, y, size, color, opacity, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.globalAlpha = Math.max(0, opacity);
    ctx.fillStyle = color;
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    // top left curve
    ctx.bezierCurveTo(-size / 2, -topCurveHeight, -size, topCurveHeight / 3, 0, size);
    // top right curve
    ctx.bezierCurveTo(size, topCurveHeight / 3, size / 2, -topCurveHeight, 0, topCurveHeight);
    ctx.fill();
    ctx.restore();
  }

  drawPetal(ctx, petal) {
    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate(petal.rotation);
    ctx.globalAlpha = petal.opacity;

    // Organic petal path
    ctx.beginPath();
    ctx.moveTo(0, -petal.size);
    ctx.bezierCurveTo(petal.size * 0.8, -petal.size * 0.5, petal.size * 0.8, petal.size * 0.6, 0, petal.size);
    ctx.bezierCurveTo(-petal.size * 0.8, petal.size * 0.6, -petal.size * 0.8, -petal.size * 0.5, 0, -petal.size);

    const grad = ctx.createLinearGradient(0, -petal.size, 0, petal.size);
    grad.addColorStop(0, `${petal.color} 0.9)`);
    grad.addColorStop(1, 'rgba(255, 175, 189, 0.7)');
    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(255, 105, 135, 0.3)';
    ctx.shadowBlur = 4;
    ctx.fill();
    ctx.restore();
  }

  loop() {
    if (!this.isRunning) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw glowing warm orbs
    for (let orb of this.orbs) {
      orb.y += orb.speedY;
      orb.x += orb.speedX;
      if (orb.y < -orb.radius) orb.y = this.height + orb.radius;
      if (orb.x < -orb.radius) orb.x = this.width + orb.radius;
      if (orb.x > this.width + orb.radius) orb.x = -orb.radius;

      const g = this.ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
      g.addColorStop(0, `hsla(${orb.colorHue}, 90%, 75%, ${orb.opacity})`);
      g.addColorStop(1, `hsla(${orb.colorHue}, 90%, 75%, 0)`);
      this.ctx.fillStyle = g;
      this.ctx.beginPath();
      this.ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }

    // 2. Update & Draw Rose Petals
    for (let petal of this.petals) {
      petal.swayOffset += petal.swaySpeed;
      petal.x += Math.sin(petal.swayOffset) * 1.2 + petal.speedX;
      petal.y += petal.speedY;
      petal.rotation += petal.rotationSpeed;

      if (petal.y > this.height + 40) {
        Object.assign(petal, this.createPetal(false));
      }
      this.drawPetal(this.ctx, petal);
    }

    // 3. Heart Bursts
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.08; // slight gravity
      b.life -= b.decay;
      b.opacity = b.life;
      this.drawHeart(this.ctx, b.x, b.y, b.size, b.color, b.opacity, b.rotation);
      if (b.life <= 0) {
        this.bursts.splice(i, 1);
      }
    }

    // 4. Confetti pieces
    for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
      const p = this.confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.rotation += p.rotSpeed;
      p.opacity -= p.decay;

      if (p.opacity <= 0 || p.y > this.height + 30) {
        this.confettiPieces.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.fillStyle = p.color;

      if (p.isHeart) {
        this.drawHeart(this.ctx, 0, 0, p.size, p.color, p.opacity);
      } else if (p.isRibbon) {
        this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }

    // 5. Fireworks
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += fw.gravity;
      fw.alpha -= fw.decay;

      if (fw.alpha <= 0) {
        this.fireworks.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, fw.alpha);
      this.ctx.fillStyle = fw.color;
      this.ctx.shadowBlur = 6;
      this.ctx.shadowColor = fw.color;
      this.ctx.beginPath();
      this.ctx.arc(fw.x, fw.y, fw.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.loop());
  }
}

window.RomanticFX = RomanticFX;
