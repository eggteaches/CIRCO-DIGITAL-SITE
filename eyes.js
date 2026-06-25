/* ═══════════════════════════════════════════════════════════
   EYES.JS — Background animado de olhos neon
   Segue o mouse, pisca aleatoriamente, flutua suavemente
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const canvas = document.getElementById('eyeCanvas');
  const ctx    = canvas.getContext('2d');

  /* ─── Paleta neon (cor do olho, cor do iris, cor da pupila) ─── */
  const PALETTES = [
    { sclera: '#00fff7', iris: '#0055ff', pupil: '#000022', glow: 'rgba(0,255,247,0.6)' },
    { sclera: '#39ff14', iris: '#005500', pupil: '#001100', glow: 'rgba(57,255,20,0.6)'  },
    { sclera: '#ff00e4', iris: '#660066', pupil: '#1a001a', glow: 'rgba(255,0,228,0.6)'  },
    { sclera: '#ffe600', iris: '#ff8800', pupil: '#1a0a00', glow: 'rgba(255,230,0,0.6)'  },
    { sclera: '#ff8c00', iris: '#ffdd00', pupil: '#1a0800', glow: 'rgba(255,140,0,0.6)'  },
    { sclera: '#bf00ff', iris: '#5500aa', pupil: '#0d0022', glow: 'rgba(191,0,255,0.6)'  },
    { sclera: '#ff2020', iris: '#aa0000', pupil: '#1a0000', glow: 'rgba(255,32,32,0.6)'  },
    { sclera: '#00eaff', iris: '#00aaff', pupil: '#001122', glow: 'rgba(0,234,255,0.6)'  },
  ];

  /* ─── Parâmetros globais ─── */
  let mouseX = window.innerWidth  / 2;
  let mouseY = window.innerHeight / 2;
  let eyes   = [];
  const EYE_COUNT = 28;

  /* ─── Classe Eye ─── */
  class Eye {
    constructor () {
      this.reset(true);
    }

    reset (initial = false) {
      /* Posição e tamanho */
      this.x    = Math.random() * window.innerWidth;
      this.y    = initial
                    ? Math.random() * window.innerHeight
                    : -120;
      this.baseW = 40 + Math.random() * 100;   // largura do olho
      this.w     = this.baseW;
      this.h     = this.baseW * (0.42 + Math.random() * 0.18);

      /* Flutuação */
      this.floatAmpX  = 15 + Math.random() * 25;
      this.floatAmpY  = 10 + Math.random() * 20;
      this.floatSpeedX = 0.0003 + Math.random() * 0.0006;
      this.floatSpeedY = 0.0004 + Math.random() * 0.0007;
      this.floatOffX  = Math.random() * Math.PI * 2;
      this.floatOffY  = Math.random() * Math.PI * 2;

      /* Rotação leve */
      this.baseAngle  = (Math.random() - 0.5) * 0.5;
      this.angleSpeed = (Math.random() - 0.5) * 0.0003;
      this.angle      = this.baseAngle;

      /* Paleta */
      this.palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

      /* Piscada */
      this.blinkTimer    = 60 + Math.random() * 300;
      this.blinkDuration = 0;
      this.blinkMax      = 12 + Math.random() * 8;
      this.isBlinking    = false;
      this.blinkPhase    = 0; // 0 = aberto, 1 = fechando, 2 = abrindo

      /* Pupila — posição suavizada */
      this.pupilOffX = 0;
      this.pupilOffY = 0;

      /* Opacidade */
      this.opacity = initial ? (0.4 + Math.random() * 0.6) : 0;
      this.targetOpacity = 0.4 + Math.random() * 0.6;
      this.fadeSpeed = 0.005 + Math.random() * 0.01;

      /* Escala de entrada */
      this.scale = initial ? 1 : 0.1;
    }

    update (now) {
      /* Flutuação */
      this.drawX = this.x + Math.sin(now * this.floatSpeedX + this.floatOffX) * this.floatAmpX;
      this.drawY = this.y + Math.cos(now * this.floatSpeedY + this.floatOffY) * this.floatAmpY;

      /* Rotação */
      this.angle = this.baseAngle + Math.sin(now * this.angleSpeed) * 0.15;

      /* Fade in */
      if (this.opacity < this.targetOpacity) {
        this.opacity = Math.min(this.targetOpacity, this.opacity + this.fadeSpeed);
      }
      if (this.scale < 1) {
        this.scale = Math.min(1, this.scale + 0.02);
      }

      /* Piscada */
      this.blinkTimer--;
      if (this.blinkTimer <= 0 && !this.isBlinking) {
        this.isBlinking   = true;
        this.blinkPhase   = 1;
        this.blinkDuration = 0;
        this.blinkTimer   = 80 + Math.random() * 250;
      }

      if (this.isBlinking) {
        this.blinkDuration++;
        if (this.blinkPhase === 1 && this.blinkDuration >= this.blinkMax / 2) {
          this.blinkPhase    = 2;
          this.blinkDuration = 0;
        }
        if (this.blinkPhase === 2 && this.blinkDuration >= this.blinkMax / 2) {
          this.isBlinking = false;
          this.blinkPhase = 0;
        }
      }

      /* Pupila segue o mouse */
      const dx = mouseX - this.drawX;
      const dy = mouseY - this.drawY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxPupilOffset = this.w * 0.18;
      const norm = dist > 0 ? 1 / dist : 0;
      const targetPX = dx * norm * Math.min(dist, maxPupilOffset);
      const targetPY = dy * norm * Math.min(dist, maxPupilOffset);

      /* Suavização */
      this.pupilOffX += (targetPX - this.pupilOffX) * 0.08;
      this.pupilOffY += (targetPY - this.pupilOffY) * 0.08;
    }

    /* Calcula a abertura vertical do olho (0 = fechado, 1 = aberto) */
    get openFactor () {
      if (!this.isBlinking) return 1;
      const progress = this.blinkDuration / (this.blinkMax / 2);
      if (this.blinkPhase === 1) return 1 - progress;
      if (this.blinkPhase === 2) return progress;
      return 1;
    }

    draw (ctx) {
      const { drawX: cx, drawY: cy, w, h, angle, palette, scale, opacity } = this;
      const open = this.openFactor;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      const hw = w / 2;
      const hh = h / 2 * open; // altura varia com a piscada

      if (hh < 0.5) {
        /* Olho completamente fechado — linha fina */
        ctx.beginPath();
        ctx.moveTo(-hw, 0);
        ctx.bezierCurveTo(-hw * 0.5, -1, hw * 0.5, -1, hw, 0);
        ctx.strokeStyle = palette.sclera;
        ctx.lineWidth   = 2;
        ctx.shadowColor = palette.glow;
        ctx.shadowBlur  = 12;
        ctx.stroke();
        ctx.restore();
        return;
      }

      /* ── Clip em forma de olho ── */
      ctx.save();
      ctx.beginPath();
      this._eyePath(ctx, hw, hh);
      ctx.clip();

      /* Fundo do olho (esclera) */
      ctx.fillStyle = palette.sclera;
      ctx.shadowColor = palette.glow;
      ctx.shadowBlur  = 20;
      ctx.fill();

      /* Iris */
      const irisR = hh * 0.85;
      const grad  = ctx.createRadialGradient(
        this.pupilOffX, this.pupilOffY, irisR * 0.1,
        this.pupilOffX, this.pupilOffY, irisR
      );
      grad.addColorStop(0, palette.iris);
      grad.addColorStop(1, palette.sclera);
      ctx.beginPath();
      ctx.arc(this.pupilOffX, this.pupilOffY, irisR, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.shadowBlur = 0;
      ctx.fill();

      /* Anel do iris */
      ctx.beginPath();
      ctx.arc(this.pupilOffX, this.pupilOffY, irisR * 0.72, 0, Math.PI * 2);
      ctx.strokeStyle = palette.sclera;
      ctx.lineWidth   = irisR * 0.08;
      ctx.globalAlpha = 0.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      /* Pupila */
      const pupilR = irisR * 0.38;
      ctx.beginPath();
      ctx.arc(this.pupilOffX, this.pupilOffY, pupilR, 0, Math.PI * 2);
      ctx.fillStyle = palette.pupil;
      ctx.fill();

      /* Brilho da pupila */
      ctx.beginPath();
      ctx.arc(
        this.pupilOffX - pupilR * 0.3,
        this.pupilOffY - pupilR * 0.3,
        pupilR * 0.22, 0, Math.PI * 2
      );
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fill();

      ctx.restore(); /* fim do clip */

      /* Contorno do olho */
      ctx.beginPath();
      this._eyePath(ctx, hw, hh);
      ctx.strokeStyle = '#000';
      ctx.lineWidth   = Math.max(2, w * 0.04);
      ctx.stroke();

      /* Glow externo */
      ctx.beginPath();
      this._eyePath(ctx, hw, hh);
      ctx.strokeStyle = palette.sclera;
      ctx.lineWidth   = Math.max(1, w * 0.02);
      ctx.shadowColor = palette.glow;
      ctx.shadowBlur  = 30;
      ctx.globalAlpha = 0.7;
      ctx.stroke();

      ctx.restore();
    }

    /* Caminho em forma de olho (mandorla / vesica piscis) */
    _eyePath (ctx, hw, hh) {
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.bezierCurveTo(-hw * 0.5, -hh * 1.2, hw * 0.5, -hh * 1.2, hw, 0);
      ctx.bezierCurveTo( hw * 0.5,  hh * 1.2, -hw * 0.5,  hh * 1.2, -hw, 0);
      ctx.closePath();
    }
  }

  /* ─── Inicialização ─── */
  function init () {
    resize();
    eyes = Array.from({ length: EYE_COUNT }, () => new Eye());
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    requestAnimationFrame(loop);
  }

  function resize () {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function onMouseMove (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  function onTouchMove (e) {
    if (e.touches.length > 0) {
      mouseX = e.touches[0].clientX;
      mouseY = e.touches[0].clientY;
    }
  }

  /* ─── Loop de animação ─── */
  function loop (now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* Fundo preto com leve trail */
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (const eye of eyes) {
      eye.update(now);
      eye.draw(ctx);

      /* Recicla olhos que saíram da tela */
      if (eye.drawY > canvas.height + 150) {
        eye.reset(false);
        eye.x = Math.random() * canvas.width;
        eye.y = -120;
      }
    }

    requestAnimationFrame(loop);
  }

  /* ─── Inicia quando o DOM estiver pronto ─── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
