const D = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const STEP = 10;

const LAYERS = [
  { d: 0, color: "#c8f5ff" },
  { d: 0.025, color: "#76DFFF" },
  { d: 0.06, color: "#3cc9ee" },
  { d: 0.105, color: "#00BEEA" },
  { d: 0.165, color: "#0097c4" },
];

const N = 240;
const WARP = (() => {
  const cum = [0];
  for (let i = 1; i <= N; i++) {
    const t = (i - 0.5) / N;
    const v = 0.5 + 0.95 * smooth((t - 0.25) / 0.35) - 0.4 * smooth((t - 0.85) / 0.15);
    cum[i] = cum[i - 1] + v;
  }
  return cum.map((c) => c / cum[N]);
})();
function warp(t) {
  const x = clamp(t) * N;
  const i = Math.min(N - 1, Math.floor(x));
  return lerp(WARP[i], WARP[i + 1], x - i);
}

function makeGeom(W, H) {
  const Ry = 0.63 * H;
  const Rx = Math.min(0.52 * H, 0.5 * W);
  const rho0 = 0.68;
  const rhoT = 0.92;
  const cy = H - rho0 * Ry;
  const mid = (1 + rhoT) / 2;
  const thLand = Math.asin(clamp(rho0 / mid));
  const cx0 = -Rx - 80;
  const cxCover = W + rho0 * Rx + 12;
  const P = cxCover + 0.1 * W;
  const tail = Math.max(0.55 * W, 0.6 * H);
  const cxEnd = W + P + tail + 60;
  const g = { W, H, Ry, Rx, rho0, rhoT, cy, mid, thLand, cx0, cxCover, P, tail, cxEnd, s: H / 900 };
  g.tLand = tAtCx(g, cx0 + 0.62 * (cxCover - cx0));
  g.tCover = tAtCx(g, cxCover);
  return g;
}
const cxAt = (g, t) => lerp(g.cx0, g.cxEnd, warp(t));
function tAtCx(g, cx) {
  let a = 0, b = 1;
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2;
    if (cxAt(g, m) < cx) a = m; else b = m;
  }
  return (a + b) / 2;
}
const thetaAt = (g, cx) =>
  lerp(-50 * D, g.thLand, smooth((cx - g.cx0) / ((g.cxCover - g.cx0) * 0.62)));
const tipAt = (g, cx, th) => ({
  x: cx + g.Rx * g.mid * Math.cos(th),
  y: g.cy + g.Ry * g.mid * Math.sin(th),
});


function surfY(g, cx, x, yTop, time) {
  const back = cx - x;
  if (back <= g.P) return yTop;
  const s = (back - g.P) / g.tail;
  if (s >= 1) return g.H + 90;
  const y = lerp(yTop, g.H + 90, smooth(s));
  const amp = 0.03 * g.H * smooth(s * 4) * (1 - smooth((s - 0.8) * 5));
  return y + amp * (Math.sin(x * 0.011 + time * 5) + 0.6 * Math.sin(x * 0.027 - time * 8) + 0.3 * Math.sin(x * 0.061 + time * 11));
}

function rhoIn(g, th, d, so) {
  return (a) => {
    const base = a <= -90 * D ? g.rho0
      : lerp(g.rho0, g.rhoT, Math.pow(clamp((a + 90 * D) / (th + 90 * D)), 1.7));
    return Math.min(base + d, so - 0.01);
  };
}

function bodyPath(g, cx, th, d, time) {
  const { Rx, Ry, cy, H, W } = g;
  const so = 1 - 0.6 * d;
  const yT = cy - Ry * so;
  const rin = rhoIn(g, th, d, so);
  const p = new Path2D();


  p.moveTo(-60, H + 90);
  for (let x = -60; x < cx; x += x > W + 60 ? 80 : STEP) p.lineTo(x, surfY(g, cx, x, yT, time));
  p.lineTo(cx, yT);


  for (let a = -90 * D; a <= th; a += 4 * D) {
    p.lineTo(cx + Rx * so * Math.cos(a), cy + Ry * so * Math.sin(a));
  }
  const ox = cx + Rx * so * Math.cos(th), oy = cy + Ry * so * Math.sin(th);
  const ri = rin(th);
  const ix = cx + Rx * ri * Math.cos(th), iy = cy + Ry * ri * Math.sin(th);


  const hx = (ox - ix) / 2, hy = (oy - iy) / 2;
  const mx = (ox + ix) / 2, my = (oy + iy) / 2;
  const tl = Math.hypot(-Rx * Math.sin(th), Ry * Math.cos(th));
  const ux = (-Rx * Math.sin(th)) / tl, uy = (Ry * Math.cos(th)) / tl;
  const hl = Math.hypot(hx, hy);
  for (let f = 0.2; f <= 1; f += 0.2) {
    const ph = f * Math.PI;
    p.lineTo(mx + hx * Math.cos(ph) + ux * hl * Math.sin(ph), my + hy * Math.cos(ph) + uy * hl * Math.sin(ph));
  }


  for (let a = th; a >= -270 * D; a -= 4 * D) {
    const r = rin(a);
    p.lineTo(cx + Rx * r * Math.cos(a), cy + Ry * r * Math.sin(a));
  }
  p.lineTo(cx, H + 90);
  p.closePath();
  return p;
}

function hollowPath(g, cx, th) {
  const rin = rhoIn(g, th, 0, 1);
  const p = new Path2D();
  for (let a = th, first = true; a >= -270 * D; a -= 4 * D) {
    const r = rin(a);
    const x = cx + g.Rx * r * Math.cos(a), y = g.cy + g.Ry * r * Math.sin(a);
    if (first) { p.moveTo(x, y); first = false; } else p.lineTo(x, y);
  }
  p.closePath();
  return p;
}


function makeParticles(g) {
  const out = [];
  const G = g.H * 16;
  const velAt = (t) => (cxAt(g, Math.min(1, t + 0.004)) - cxAt(g, Math.max(0, t - 0.004))) / 0.008;
  const add = (tb, x0, y0, vx, vy, life, r, a) => out.push({ tb, x0, y0, vx, vy, life, r, a, G });


  for (let i = 0; i < 90; i++) {
    const tb = lerp(0.06, g.tLand, Math.random());
    const cx = cxAt(g, tb), th = thetaAt(g, cx), tip = tipAt(g, cx, th);
    const v = velAt(tb);
    add(tb, tip.x, tip.y, v * (0.5 + Math.random() * 0.4), -g.H * (0.1 + Math.random() * 1.4), 0.07 + Math.random() * 0.1, 1 + Math.random() * 3.5, 0.5 + Math.random() * 0.5);
  }

  for (let i = 0; i < 110; i++) {
    const tb = g.tLand + Math.random() * 0.06;
    const cx = cxAt(g, tb), tip = tipAt(g, cx, g.thLand);
    const v = velAt(tb);
    add(tb, tip.x + (Math.random() - 0.5) * 60, g.H - 5, v * (0.3 + Math.random() * 0.8), -g.H * (1 + Math.random() * 3.2), 0.1 + Math.random() * 0.16, 1.5 + Math.random() * 5, 0.6 + Math.random() * 0.4);
  }
  return out;
}

const lipFoam = Array.from({ length: 90 }, () => ({ u: Math.random(), o: Math.random(), r: 1 + Math.random() * 3.5, a: 0.4 + Math.random() * 0.5, ph: Math.random() * 6.28 }));
const tailFoam = Array.from({ length: 110 }, () => ({ u: Math.random(), o: Math.random(), r: 1 + Math.random() * 4, a: 0.35 + Math.random() * 0.5, ph: Math.random() * 6.28 }));


export function drawWaveFrame(ctx, g, t, time, particles) {
  const { W, H, Rx, Ry, cy, s } = g;
  ctx.clearRect(0, 0, W, H);
  const cx = cxAt(g, t);
  const th = thetaAt(g, cx);


  if (cx + Rx > 0 && cx - Rx < W) {
    const rin0 = rhoIn(g, th, 0, 1);
    const wall = new Path2D();
    for (let a = th, first = true; a >= -270 * D; a -= 4 * D) {
      const r = rin0(a);
      const x = cx + Rx * r * Math.cos(a), y = cy + Ry * r * Math.sin(a);
      if (first) { wall.moveTo(x, y); first = false; } else wall.lineTo(x, y);
    }
    ctx.save();
    ctx.clip(hollowPath(g, cx, th));
    ctx.lineJoin = "round";
    for (let w = 200; w >= 16; w -= 12) {
      ctx.lineWidth = w * s;
      ctx.strokeStyle = "rgba(0, 55, 95, 0.028)";
      ctx.stroke(wall);
    }
    ctx.restore();
  }

  for (const L of LAYERS) {
    ctx.fillStyle = L.color;
    ctx.fill(bodyPath(g, cx, th, L.d, time));
  }


  if (cx + Rx > 0 && cx - Rx < W) {
    const rin0 = rhoIn(g, th, 0, 1);
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineWidth = 3 * s;
    [0.25, 0.5, 0.78].forEach((f, k) => {
      ctx.beginPath();
      for (let a = -200 * D, first = true; a <= th - 6 * D; a += 4 * D) {
        const r = lerp(rin0(a), 1, f);
        const x = cx + Rx * r * Math.cos(a), y = cy + Ry * r * Math.sin(a);
        if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
      }
      ctx.setLineDash([34 * s, 70 * s]);
      ctx.lineDashOffset = -time * 520 * s - k * 40;
      ctx.strokeStyle = `rgba(255,255,255,${0.42 - k * 0.08})`;
      ctx.stroke();
    });
    ctx.setLineDash([]);


    for (const [w, al] of [[16, 0.25], [6, 0.9]]) {
      ctx.beginPath();
      for (let a = Math.max(-90 * D, th - 75 * D), first = true; a <= th; a += 3 * D) {
        const x = cx + Rx * Math.cos(a), y = cy + Ry * Math.sin(a);
        if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
      }
      ctx.lineWidth = w * s;
      ctx.strokeStyle = `rgba(255,255,255,${al})`;
      ctx.stroke();
    }
    ctx.restore();


    ctx.fillStyle = "#fff";
    for (const b of lipFoam) {
      const a = lerp(th - 80 * D, th, b.u);
      const k = 1 + 0.03 * b.o + Math.sin(time * 4 + b.ph) * 0.01;
      ctx.globalAlpha = b.a;
      ctx.beginPath();
      ctx.arc(cx + Rx * k * Math.cos(a), cy + Ry * k * Math.sin(a), b.r * s, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }


  const xStart = cx - g.P + 40, xEnd = cx - g.P - g.tail;
  if (xStart > -40 && xEnd < W + 40) {
    const yT = cy - Ry;
    ctx.save();
    ctx.lineJoin = "round";
    for (const [w, al] of [[20, 0.28], [6, 0.9]]) {
      ctx.beginPath();
      for (let x = Math.min(xStart, W + 60), first = true; x >= Math.max(xEnd, -60); x -= STEP) {
        const y = surfY(g, cx, x, yT, time);
        if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
      }
      ctx.lineWidth = w * s;
      ctx.strokeStyle = `rgba(255,255,255,${al})`;
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#fff";
    for (const b of tailFoam) {
      const x = cx - g.P - b.u * g.tail + 30 * (1 - b.u);
      if (x < -10 || x > W + 10) continue;
      const y = surfY(g, cx, x, yT, time) + (b.o - 0.4) * 34 * s + Math.sin(time * 3 + b.ph) * 2;
      ctx.globalAlpha = b.a;
      ctx.beginPath();
      ctx.arc(x, y, b.r * s, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = "#fff";
  for (const p of particles) {
    const tau = t - p.tb;
    if (tau < 0 || tau > p.life) continue;
    const x = p.x0 + p.vx * tau;
    const y = p.y0 + p.vy * tau + 0.5 * p.G * tau * tau;
    ctx.globalAlpha = p.a * (1 - (tau / p.life) ** 2);
    ctx.beginPath();
    ctx.arc(x, y, p.r * s, 0, 6.283);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function fadeFallback(onCovered, duration) {
  const el = document.createElement("div");
  Object.assign(el.style, { position: "fixed", inset: "0", background: "#00BEEA", zIndex: "9999" });
  document.body.append(el);
  const d = Math.min(duration, 600);
  const anim = el.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: d, easing: "ease-in-out" });
  setTimeout(onCovered, d / 2);
  return anim.finished.then(() => el.remove());
}

export function washAway(onCovered, duration = 2400) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fadeFallback(onCovered, duration);

  const canvas = document.createElement("canvas");
  Object.assign(canvas.style, {
    position: "fixed", inset: "0", width: "100%", height: "100%",
    zIndex: "9999", pointerEvents: "auto",
  });
  const ctx = canvas.getContext("2d");
  document.body.append(canvas);

  let g, particles;
  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    const W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    g = makeGeom(W, H);
    particles = makeParticles(g);
  };
  resize();
  window.addEventListener("resize", resize);

  return new Promise((resolve) => {
    const start = performance.now();
    let covered = false;
    const frame = (now) => {
      const elapsed = Math.max(0, now - start);
      const t = clamp(elapsed / duration);
      drawWaveFrame(ctx, g, t, elapsed / 1000, particles);
      if (!covered && t >= g.tCover) {
        covered = true;
        onCovered?.();
      }
      if (t < 1) requestAnimationFrame(frame);
      else {
        window.removeEventListener("resize", resize);
        canvas.remove();
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
}


export const _internals = { makeGeom, makeParticles };