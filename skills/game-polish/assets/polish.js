/* game-polish helpers for plain canvas games. No dependencies. MIT license. */
(function (root) {
  "use strict";

  const MAX_PARTICLES = 300;

  const palettes = {
    dusk: { bg0: "#0f1230", bg1: "#3a2350", far: "#574a7c", main: "#7fe7dc", danger: "#ff6b5e", accent: "#ffd166", text: "#fff6e9" },
    forest: { bg0: "#0d1f1c", bg1: "#1f4a3d", far: "#39705a", main: "#f4f1de", danger: "#ff7f51", accent: "#f2cc5c", text: "#f7f5e8" },
    paper: { bg0: "#fbf3e4", bg1: "#f0dcc0", far: "#dcc3a1", main: "#1d5c63", danger: "#b8322a", accent: "#8a5a00", text: "#2b2320" },
    ice: { bg0: "#0a1c2e", bg1: "#1d4e6b", far: "#3c7896", main: "#ffffff", danger: "#ff8fa3", accent: "#ffe08a", text: "#f2fbff" },
  };

  function reducedMotion() {
    return root.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* A canvas with a fixed game size that stays sharp at any display size. */
  function stage(canvas, width, height) {
    const ctx = canvas.getContext("2d");
    function resize() {
      const shown = canvas.getBoundingClientRect().width || width;
      const scale = (shown / width) * (root.devicePixelRatio || 1);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }
    canvas.style.aspectRatio = width + " / " + height;
    root.addEventListener("resize", resize);
    resize();

    return {
      ctx,
      width,
      height,
      loop(frame) {
        let last = performance.now();
        function tick(now) {
          const dt = Math.min(Math.max((now - last) / 1000, 0), 1 / 30);
          last = now;
          frame(dt, ctx);
          root.requestAnimationFrame(tick);
        }
        root.requestAnimationFrame(tick);
      },
    };
  }

  function effects() {
    let particles = [];
    let popups = [];
    let trauma = 0;
    let paused = 0;
    let time = 0;

    return {
      shake(amount) {
        if (!reducedMotion()) trauma = Math.min(1, trauma + amount);
      },

      pause(seconds) {
        if (!reducedMotion()) paused = Math.max(paused, seconds);
      },

      burst(x, y, options) {
        const o = Object.assign(
          { color: "#fff", count: 12, speed: 220, size: 5, life: 0.5, angle: 0, spread: Math.PI * 2 },
          options
        );
        const count = reducedMotion() ? Math.ceil(o.count / 3) : o.count;
        for (let i = 0; i < count && particles.length < MAX_PARTICLES; i++) {
          const angle = o.angle + (Math.random() - 0.5) * o.spread;
          const speed = o.speed * (0.3 + Math.random() * 0.7);
          const life = o.life * (0.6 + Math.random() * 0.4);
          particles.push({
            x, y, life, total: life, color: o.color,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: o.size * (0.5 + Math.random() * 0.5),
          });
        }
      },

      popup(x, y, text, color) {
        popups.push({ x, y, text, color, life: 0.7, total: 0.7 });
      },

      /* Returns the time step for the game: 0 while a hit pause is running. */
      update(dt) {
        time += dt;
        trauma = Math.max(0, trauma - dt * 1.8);
        if (paused > 0) {
          paused -= dt;
          return 0;
        }
        const drag = Math.exp(-3 * dt);
        for (const p of particles) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= drag;
          p.vy *= drag;
          p.life -= dt;
        }
        for (const p of popups) {
          p.y -= 45 * dt;
          p.life -= dt;
        }
        particles = particles.filter((p) => p.life > 0);
        popups = popups.filter((p) => p.life > 0);
        return dt;
      },

      applyShake(ctx) {
        const power = trauma * trauma * 16;
        ctx.translate(Math.sin(time * 71) * power, Math.sin(time * 93 + 2) * power);
      },

      draw(ctx) {
        ctx.save();
        for (const p of particles) {
          const left = p.life / p.total;
          ctx.globalAlpha = left;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * left, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.textAlign = "center";
        ctx.font = "700 20px system-ui, sans-serif";
        for (const p of popups) {
          ctx.globalAlpha = Math.min(1, (p.life / p.total) * 2);
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, p.x, p.y);
        }
        ctx.restore();
      },

      clear() {
        particles = [];
        popups = [];
        trauma = 0;
        paused = 0;
      },
    };
  }

  root.Polish = { palettes, stage, effects, reducedMotion };
})(window);
