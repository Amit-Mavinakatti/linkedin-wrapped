import { zipSync } from "fflate";
import { toCanvas } from "html-to-image";

const W = 1200;
const H = 1500;

const THEMES = {
  editorial: {
    bg: "#101713", panel: "#1c2921", accent: "#d9ff68",
    second: "#8bd3a5", ink: "#f5f4e9", muted: "#a5b2a5",
    glow: "#b7ff5c"
  },
  midnight: {
    bg: "#111020", panel: "#211d3a", accent: "#b8a6ff",
    second: "#6bd6ed", ink: "#f8f5ff", muted: "#aaa5c8",
    glow: "#9277ff"
  },
  minimal: {
    bg: "#f0eee5", panel: "#dedfd3", accent: "#244b3b",
    second: "#91a98c", ink: "#18271e", muted: "#68766c",
    glow: "#a9c6a0"
  },
  electric: {
    bg: "#1a101e", panel: "#332039", accent: "#ff91c8",
    second: "#9b7aff", ink: "#fff2fa", muted: "#c4a9bb",
    glow: "#ff67bd"
  }
};

export const STORY_SCENES = [
  { id: "cover", label: "The opening" },
  { id: "reach", label: "Your reach" },
  { id: "engagement", label: "Your impact" },
  { id: "growth", label: "Your growth" },
  { id: "audience", label: "Your audience" },
  { id: "bestPost", label: "Your best work" },
  { id: "closing", label: "Next chapter" }
];

const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const ease = t => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const number = n => Number(n || 0).toLocaleString("en-IN");
const compact = n => new Intl.NumberFormat("en", {
  notation: "compact", maximumFractionDigits: 1
}).format(Number(n || 0));

function rounded(ctx, x, y, w, h, r, fill, stroke, lineWidth = 2) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function text(ctx, value, x, y, size, color, weight = 700, align = "left", font = "Arial") {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(String(value ?? ""), x, y);
  ctx.textAlign = "left";
}

function fitText(ctx, value, x, y, maxWidth, size, color, weight = 700, minSize = 18) {
  let current = size;
  const content = String(value ?? "");
  while (current > minSize) {
    ctx.font = `${weight} ${current}px Arial`;
    if (ctx.measureText(content).width <= maxWidth) break;
    current -= 2;
  }
  text(ctx, content, x, y, current, color, weight);
}

function smallLabel(ctx, value, x, y, color, size = 17) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px Arial`;
  ctx.letterSpacing = "2px";
  ctx.fillText(String(value).toUpperCase(), x, y);
  ctx.restore();
}

function gradient(ctx, x1, y1, x2, y2, colors) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  colors.forEach(([stop, color]) => g.addColorStop(stop, color));
  return g;
}

function glow(ctx, x, y, radius, color, alpha = 1) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

function line(ctx, points, color, width = 4) {
  if (!points || points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

function polygon(ctx, points, fill, stroke) {
  if (!points.length) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function background(ctx, t, scene, time = 0) {
  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, W, H);


  glow(ctx, scene === "growth" ? 180 : 1030,
    300 + Math.sin(time * 1.4) * 30, 560, t.glow, 0.23);

  // Asymmetric editorial panels.
  if (scene === "cover" || scene === "closing") {
    polygon(ctx, [[820, 0], [1200, 0], [1200, 850], [1040, 690]], t.panel);
  }

  // Fine print-like grid, deliberately subdued.
  ctx.save();
  ctx.strokeStyle = t.ink + "0a";
  ctx.lineWidth = 1;
  for (let x = 80; x < W; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 80; y < H; y += 80) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.restore();

  // Grain texture.
  for (let i = 0; i < 300; i++) {
    const x = (i * 173 + 31) % W;
    const y = (i * 293 + 77) % H;
    ctx.fillStyle = t.ink + (i % 5 === 0 ? "20" : "08");
    ctx.fillRect(x, y, 2 + (i % 2), 2 + (i % 2));
  }


  // Subtle ambient particles add motion and depth to every scene.
  drawAmbientParticles(ctx, t, time);

  // Scene-specific decorative geometry.
  if (scene === "reach") {
    ctx.save();
    ctx.translate(960, 440);
    ctx.rotate(time * 0.025);
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(0, 0, 90 + i * 38, 170 + i * 24, i * 0.13, 0, Math.PI * 2);
      ctx.strokeStyle = t.accent + "22";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  if (scene === "audience") {
    for (let i = 0; i < 18; i++) {
      const x = 820 + (i % 3) * 115;
      const y = 180 + Math.floor(i / 3) * 100;
      ctx.beginPath();
      ctx.arc(x, y, 3 + (i % 4) * 2, 0, Math.PI * 2);
      ctx.fillStyle = t.accent + "55";
      ctx.fill();
    }
  }
}

function footer(ctx, t, index, total, settings) {
  const owner = String(settings?.name || "").trim();
  const footerLabel = owner
    ? `LINKEDIN WRAPPED  /  ${owner.toUpperCase()}`
    : "LINKEDIN WRAPPED  /  YOUR YEAR";
  fitText(ctx, footerLabel, 82, 1430, 850, 14, t.muted, 700, 9);
  text(ctx, `${String(index + 1).padStart(2, "0")}  /  ${String(total).padStart(2, "0")}`,
    1115, 1430, 17, t.accent, 700, "right");
  rounded(ctx, 82, 1460, 1035, 4, 2, t.ink + "20");
  rounded(ctx, 82, 1460, 1035 * ((index + 1) / Math.max(total, 1)), 4, 2, t.accent);
}

function drawOrb(ctx, x, y, r, t, time = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(time * 0.1);

  const g = ctx.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, t.accent);
  g.addColorStop(0.55, t.second);
  g.addColorStop(1, t.accent + "66");

  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.ellipse(-r * 0.12, -r * 0.1, r * 0.56, r * 0.8, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  ctx.strokeStyle = t.ink + "55";
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, r * (0.55 + i * 0.13), r * (0.8 + i * 0.08), i * 0.2, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}


function drawExtrudedText(ctx, value, x, y, size, t, align = "center") {
  const label = String(value);
  ctx.save();
  ctx.font = `900 ${size}px Arial`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";

  const depth = 15;
  for (let i = depth; i > 0; i--) {
    ctx.fillStyle = i % 2 === 0 ? t.second : t.accent;
    ctx.globalAlpha = 0.13 + (1 - i / depth) * 0.35;
    ctx.fillText(label, x + i * 1.8, y + i * 2.2);
  }

  ctx.globalAlpha = 1;
  ctx.shadowColor = t.glow;
  ctx.shadowBlur = 35;

  const fill = ctx.createLinearGradient(x, y - size, x, y + 15);
  fill.addColorStop(0, "#ffffff");
  fill.addColorStop(0.45, t.ink);
  fill.addColorStop(1, t.accent);

  ctx.fillStyle = fill;
  ctx.fillText(label, x, y);

  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = t.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeText(label, x, y);
  ctx.restore();
}

function drawGlassPanel(ctx, x, y, w, h, t, time = 0) {
  ctx.save();

  rounded(
    ctx, x + 10, y + 16, w, h, 24,
    "rgba(0,0,0,0.30)"
  );

  const fill = ctx.createLinearGradient(x, y, x + w, y + h);
  fill.addColorStop(0, t.panel + "ed");
  fill.addColorStop(0.5, t.panel + "c9");
  fill.addColorStop(1, t.bg + "e8");

  rounded(ctx, x, y, w, h, 24, fill, t.ink + "38", 2);

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x + 2, y + 2, w - 4, h - 4, 22);
  ctx.clip();

  const sheen = ctx.createLinearGradient(
    x, y, x + w, y + h
  );
  sheen.addColorStop(0, "rgba(255,255,255,0.13)");
  sheen.addColorStop(0.35, "rgba(255,255,255,0.015)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, w, h);

  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = t.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 2);
  ctx.lineTo(x + w - 20, y + 2);
  ctx.stroke();

  ctx.restore();

  ctx.globalAlpha = 0.12 + Math.sin(time * 1.4) * 0.035;
  glow(ctx, x + w * 0.82, y + h * 0.18, 110, t.glow, 0.5);
  ctx.restore();
}

function drawAmbientParticles(ctx, t, time) {
  ctx.save();

  for (let i = 0; i < 75; i++) {
    const baseX = (i * 197 + 41) % W;
    const baseY = (i * 307 + 83) % H;
    const drift = Math.sin(time * 0.35 + i * 1.7) * 13;
    const x = baseX + drift;
    const y = (baseY - time * (5 + i % 7) + H * 10) % H;
    const pulse = 0.3 + 0.7 * Math.abs(Math.sin(time * 0.7 + i));

    ctx.globalAlpha = pulse * (i % 6 === 0 ? 0.8 : 0.38);
    ctx.fillStyle = i % 4 === 0 ? t.second : t.accent;
    ctx.beginPath();
    ctx.arc(x, y, i % 9 === 0 ? 3 : 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}



function drawAnimatedMetricCard(ctx, x, y, w, h, label, value, t, time, p) {
  const pulse = 0.5 + Math.sin(time * 1.5) * 0.5;
  const entrance = ease(p);

  ctx.save();
  ctx.globalAlpha = entrance;

  drawGlassPanel(ctx, x, y, w, h, t, time);

  glow(
    ctx,
    x + w - 35,
    y + 35,
    125,
    t.glow,
    0.12 + pulse * 0.09
  );

  smallLabel(ctx, label, x + 30, y + 48, t.muted, 15);

  ctx.save();
  ctx.translate(x + 30, y + 145);
  ctx.scale(0.985 + pulse * 0.015, 0.985 + pulse * 0.015);

  fitText(
    ctx,
    value,
    0, 0, w - 65, 91,
    t.accent, 900, 42
  );
  ctx.restore();

  rounded(
    ctx,
    x + 30, y + h - 32,
    Math.max(55, (w - 60) * (0.25 + entrance * 0.75)),
    5, 3,
    gradient(ctx, x, y, x + w, y, [
      [0, t.accent],
      [1, t.second]
    ])
  );

  ctx.globalAlpha = 0.25 + pulse * 0.25;
  ctx.strokeStyle = t.accent;
  ctx.lineWidth = 1.5;
  rounded(ctx, x, y, w, h, 24, null, t.accent, 1.5);

  ctx.restore();
}

function drawSceneAtmosphere(ctx, t, time, scene) {
  ctx.save();

  // A moving light sweep, deliberately subtle to preserve readability.
  const sweepX = ((time * 105) % 1500) - 150;

  const sweep = ctx.createLinearGradient(
    sweepX, 0, sweepX + 190, 0
  );
  sweep.addColorStop(0, "rgba(255,255,255,0)");
  sweep.addColorStop(0.5, "rgba(255,255,255,0.045)");
  sweep.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = sweep;
  ctx.fillRect(0, 0, W, H);

  // Cinematic edge shading.
  const vignette = ctx.createRadialGradient(
    W / 2, H / 2, 360,
    W / 2, H / 2, 900
  );
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.22)");

  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Small scene-specific light accents.
  const accentX = scene === "growth" ? 190 : 1020;
  const accentY = 300 + Math.sin(time * 0.7) * 35;

  glow(ctx, accentX, accentY, 190, t.glow, 0.055);

  ctx.restore();
}

function drawCover(ctx, data, settings, t, p, time) {
  background(ctx, t, "cover", time);

  const entrance = ease(p);

  ctx.save();
  ctx.globalAlpha = entrance;

  smallLabel(ctx, "THE CREATOR YEARBOOK / ANNUAL EDITION", 76, 105, t.muted, 14);
  text(ctx, "2026", 1124, 105, 24, t.accent, 800, "right");

  drawExtrudedText(ctx, "LINKEDIN", 76, 315, 104, t, "left");
  drawExtrudedText(ctx, "WRAPPED", 76, 445, 124, t, "left");

  smallLabel(ctx, "YOUR 2026 PROFESSIONAL STORY", 80, 505, t.muted, 13);

  rounded(ctx, 80, 565, 170, 4, 2, t.accent);

  fitText(ctx, settings.name || "Your name", 80, 650, 1040, 62, t.ink, 800, 42);
  fitText(
    ctx,
    settings.headline || "A year of creating, connecting and growing.",
    80, 710, 1030, 26, t.muted, 400, 18
  );

  smallLabel(ctx, "YOUR YEAR IN NUMBERS", 80, 805, t.muted, 15);

  const metricValues = {
    impressions: ["TOTAL IMPRESSIONS", compact(data.impressions)],
    engagements: ["TOTAL ENGAGEMENTS", compact(data.engagements)],
    followers: ["TOTAL FOLLOWERS", compact(data.followers)],
    newFollowers: ["NEW FOLLOWERS", compact(data.newFollowers)],
    rate: ["ENGAGEMENT RATE", data.rate == null ? "â€”" : `${data.rate}%`]
  };

  const selected = (settings.metrics || ["impressions", "engagements", "followers"])
    .filter(id => metricValues[id]);

  const columns = selected.length <= 2 ? Math.max(1, selected.length) : selected.length <= 4 ? 2 : 3;
  const rows = Math.ceil(selected.length / columns);
  const gap = 22;
  const margin = 80;
  const cardW = (W - margin * 2 - gap * (columns - 1)) / columns;
  const cardH = rows > 1 ? 150 : 190;
  const startY = rows > 1 ? 850 : 875;

  selected.forEach((id, i) => {
    const col = i % columns;
    const row = Math.floor(i / columns);
    const x = margin + col * (cardW + gap);
    const y = startY + row * (cardH + 18);
    const [label, value] = metricValues[id];

    drawGlassPanel(ctx, x, y, cardW, cardH, t, time);

    smallLabel(ctx, `METRIC_${String(i + 1).padStart(2, "0")}`, x + 22, y + 30, t.muted, 11);
    smallLabel(ctx, label, x + 22, y + 62, t.muted, 12);

    fitText(
      ctx, value, x + 22, y + 112, cardW - 44, 43,
      t.accent, 900, 32
    );

    rounded(ctx, x + 22, y + cardH - 20, 58, 4, 2, i % 2 ? t.second : t.accent);
  });

  smallLabel(ctx, "ONE YEAR. COUNTLESS CONNECTIONS. YOUR STORY.", 600, 1390, t.muted, 13);

  const website = "https://linkedin-wrapped-self.vercel.app";
  fitText(ctx, `TRY YOURS AT  /  ${website}`, 80, 1450, 1040, 16, t.accent, 700, 11);

  ctx.restore();
}
function drawReach(ctx, data, settings, t, p, time) {
  background(ctx, t, "reach", time);

  smallLabel(ctx, "01  /  THE WORLD SAW YOU", 85, 115, t.accent);
  text(ctx, "YOUR REACH", 82, 250, 83, t.ink, 900);
  text(ctx, "TRAVELLED.", 82, 340, 83, t.accent, 900);

  const cx = 600, cy = 760;
  const count = 84;
  const total = Number(data.impressions || 0);

  // Data becomes a radial constellation.
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const wave = Math.sin(i * 2.3 + time * 0.6) * 12;
    const radius = 115 + (i / count) * 170 + wave;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    const size = 2 + (i % 5) * 1.5;

    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = i % 4 === 0 ? t.second : t.accent + "aa";
    ctx.globalAlpha = 0.25 + 0.75 * ease(p);
    ctx.fill();
    ctx.globalAlpha = 1;

    if (i % 7 === 0) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.strokeStyle = t.accent + "16";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Orbit rings.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(time * 0.025);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 130 + i * 45, 190 + i * 30, i * 0.25, 0, Math.PI * 2);
    ctx.strokeStyle = t.ink + "20";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();

  text(ctx, compact(total), cx, cy + 20, 112, t.ink, 900, "center");
  smallLabel(ctx, "TOTAL IMPRESSIONS", cx, cy + 75, t.accent, 16);

  // Trend ribbon.
  const rows = (data.trends || []).slice(-36);
  if (rows.length > 1) {
    const values = rows.map(row => Number(row.impressions || 0));
    const max = Math.max(1, ...values);
    const points = values.map((v, i) => ({
      x: 105 + i * (990 / (values.length - 1)),
      y: 1190 - (v / max) * 175 * ease(p)
    }));

    const area = [[points[0].x, 1240], ...points.map(v => [v.x, v.y]), [points.at(-1).x, 1240]];
    polygon(ctx, area, gradient(ctx, 0, 1050, 0, 1240, [
      [0, t.accent + "45"], [1, t.accent + "00"]
    ]));
    line(ctx, points, t.accent, 5);
    points.forEach((point, i) => {
      if (i % 5 === 0) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = t.ink;
        ctx.fill();
      }
    });
  }

  smallLabel(ctx, "YOUR REACH, OVER TIME", 95, 1280, t.muted, 15);
}

function drawEngagement(ctx, data, settings, t, p, time) {
  background(ctx, t, "engagement", time);

  smallLabel(ctx, "02  /  THE CONVERSATION", 85, 115, t.accent);
  text(ctx, "YOU STARTED", 82, 260, 82, t.ink, 900);
  text(ctx, "SOMETHING.", 82, 350, 82, t.accent, 900);

  drawAnimatedMetricCard(ctx, 85, 405, 550, 260,
    "TOTAL ENGAGEMENTS", number(data.engagements), t, time, p);

  // Sculptural engagement bars.
  const rows = (data.trends || []).slice(-24);
  const values = rows.length
    ? rows.map(row => Number(row.engagements || 0))
    : (data.topPosts || []).slice(0, 24).map(post => Number(post.value || 0));

  if (values.length) {
    const max = Math.max(1, ...values);
    const startX = 95;
    const baseY = 1110;
    const chartW = 1010;
    const gap = 9;
    const barW = Math.max(8, chartW / values.length - gap);

    values.forEach((value, i) => {
      const h = Math.max(5, (value / max) * 350 * ease(p));
      const x = startX + i * (chartW / values.length);
      const g = gradient(ctx, x, baseY - h, x + barW, baseY, [
        [0, i % 4 === 0 ? t.second : t.accent],
        [1, t.second + "77"]
      ]);
      rounded(ctx, x, baseY - h, barW, h, Math.min(9, barW / 2), g);
    });
  }

  // Highlight rate as a separate editorial stamp.
  if (data.rate != null) {
    ctx.save();
    ctx.translate(910, 520);
    ctx.rotate(0.08);
    rounded(ctx, -150, -100, 285, 170, 18, t.panel, t.accent + "77", 3);
    smallLabel(ctx, "ENGAGEMENT RATE", -120, -55, t.muted, 13);
    text(ctx, `${data.rate}%`, -120, 25, 67, t.accent, 900);
    text(ctx, "OF YOUR REACH", -120, 55, 12, t.muted, 700);
    ctx.restore();
  }

  smallLabel(ctx, "THE RHYTHM OF YOUR ENGAGEMENT", 95, 1190, t.muted, 15);
  text(ctx, "Every interaction added to the story.", 95, 1270, 24, t.ink, 400);
}

function drawGrowth(ctx, data, settings, t, p, time) {
  background(ctx, t, "growth", time);

  smallLabel(ctx, "03  /  THE PEOPLE WHO STAYED", 85, 115, t.accent);
  text(ctx, "YOUR COMMUNITY", 82, 255, 74, t.ink, 900);

  drawAnimatedMetricCard(ctx, 80, 300, 560, 230,
    "TOTAL FOLLOWERS", number(data.followers), t, time, p);

  let rows = (data.followerTrends || []).slice(-48);
  let values = rows.map(row => Number(row.totalFollowers ?? row.followers ?? 0));

  if (values.length && values.every(v => !v)) {
    let running = Math.max(0, data.followers - data.newFollowers);
    values = rows.map(row => {
      running += Number(row.newFollowers || 0);
      return running;
    });
  }

  if (values.length < 2) {
    values = [Math.max(0, data.followers - data.newFollowers), data.followers];
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);

  const points = values.map((value, i) => ({
    x: 100 + i * (1000 / Math.max(1, values.length - 1)),
    y: 1040 - ((value - min) / range) * 390 * ease(p)
  }));

  const area = [
    [points[0].x, 1080],
    ...points.map(point => [point.x, point.y]),
    [points.at(-1).x, 1080]
  ];

  polygon(ctx, area, gradient(ctx, 0, 620, 0, 1080, [
    [0, t.accent + "70"], [1, t.accent + "00"]
  ]));

  // Additional offset line creates depth.
  line(ctx, points.map(point => ({ x: point.x, y: point.y + 17 })), t.second + "77", 2);
  line(ctx, points, t.accent, 7);

  const last = points.at(-1);
  ctx.beginPath();
  ctx.arc(last.x, last.y, 16, 0, Math.PI * 2);
  ctx.fillStyle = t.ink;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(last.x, last.y, 8, 0, Math.PI * 2);
  ctx.fillStyle = t.accent;
  ctx.fill();

  rounded(ctx, 90, 1160, 1020, 150, 22, t.panel, t.ink + "22");
  smallLabel(ctx, "NEW FOLLOWERS", 125, 1215, t.muted, 15);
  text(ctx, `+${number(data.newFollowers)}`, 125, 1280, 48, t.accent, 900);
  text(ctx, "A community built one connection at a time.", 510, 1265, 21, t.ink, 400);
}

function percentValue(value) {
  if (typeof value === "string") {
    const parsed = Number(value.replace("%", "").replace(/,/g, "").trim());
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return Number(value || 0);
}

function drawAudience(ctx, data, settings, t, p, time) {
  background(ctx, t, "audience", time);

  smallLabel(ctx, "04  /  THE PEOPLE BEHIND THE NUMBERS", 85, 115, t.accent);
  text(ctx, "WHO'S IN", 82, 250, 92, t.ink, 900);
  text(ctx, "YOUR WORLD?", 82, 345, 92, t.accent, 900);

  const groups = [
    { title: "AUDIENCE", rows: data.demographics?.audience || [] },
    { title: "CONTENT", rows: data.demographics?.content || [] }
  ];

  let y = 490;
  let rendered = 0;

  groups.forEach((group) => {
    const rows = group.rows.slice(0, 4);
    if (!rows.length) return;

    smallLabel(ctx, group.title, 95, y, t.muted, 16);
    y += 45;

    rows.forEach((item, index) => {
      const category = String(item.category || item.value || "Audience segment");
      const value = String(item.value || "");
      const pct = percentValue(item.percentage);
      const safePct = clamp(pct / 100, 0, 1);
      const barY = y + 45;

      rounded(ctx, 95, barY, 1010, 12, 6, t.ink + "18");
      rounded(ctx, 95, barY, 1010 * safePct * ease(p), 12, 6,
        index % 2 === 0 ? t.accent : t.second);

      fitText(ctx, category, 95, y + 25, 700, 25, t.ink, 700, 17);
      text(ctx, `${pct ? `${pct}%` : value}`, 1095, y + 25, 23, t.accent, 700, "right");

      y += 105;
      rendered++;
    });

    y += 25;
  });

  if (!rendered) {
    rounded(ctx, 95, 540, 1010, 300, 28, t.panel, t.ink + "22");
    text(ctx, "YOUR COMMUNITY", 145, 660, 48, t.ink, 800);
    text(ctx, "Your export did not include demographic breakdowns.", 145, 730, 23, t.muted, 400);
    text(ctx, "Your story is still worth telling.", 145, 790, 23, t.accent, 700);
  } else {
    rounded(ctx, 95, 1200, 1010, 100, 20, t.panel, t.ink + "20");
    text(ctx, "A network is more than a number.", 130, 1265, 29, t.ink, 700);
  }
}

function drawBestPost(ctx, data, settings, t, p, time) {
  background(ctx, t, "bestPost", time);

  smallLabel(ctx, "05  /  YOUR WORK, OUT IN THE WORLD", 85, 115, t.accent);
  text(ctx, "THE POST", 82, 260, 100, t.ink, 900);
  text(ctx, "THAT ROSE.", 82, 365, 100, t.accent, 900);

  const posts = (data.topPosts || []).slice(0, 3);

  if (!posts.length) {
    rounded(ctx, 90, 520, 1020, 440, 28, t.panel, t.ink + "22");
    text(ctx, "YOUR NEXT", 140, 700, 67, t.ink, 900);
    text(ctx, "BREAKTHROUGH.", 140, 790, 67, t.accent, 900);
    text(ctx, "No ranked top-post data was present in this export.", 140, 860, 21, t.muted, 400);
  } else {
    const best = posts[0];

    // Large achievement card.
    drawGlassPanel(ctx, 85, 475, 1030, 500, t, time);
    smallLabel(ctx, "YOUR MOST ENGAGING POST", 135, 555, t.accent, 17);
    text(ctx, number(best.value), 125, 745, 142, t.ink, 900);
    smallLabel(ctx, "ENGAGEMENTS", 140, 805, t.muted, 16);

    if (best.publishedDate) {
      fitText(ctx, `PUBLISHED  /  ${String(best.publishedDate)}`, 140, 890, 850, 22, t.muted, 500);
    }

    posts.slice(0, 3).forEach((post, i) => {
      const y = 1080 + i * 92;
      smallLabel(ctx, `0${i + 1}`, 115, y, t.accent, 17);
      text(ctx, `${number(post.value)} engagements`, 195, y, 24, t.ink, 700);
      rounded(ctx, 195, y + 20, 780, 6, 3, t.ink + "20");
      rounded(ctx, 195, y + 20,
        780 * (Number(post.value || 0) / Math.max(1, Number(posts[0].value || 0))),
        6, 3, i === 0 ? t.accent : t.second);
    });
  }

  text(ctx, "One idea can travel further than you imagine.", 90, 1380, 22, t.muted, 400);
}

function drawClosing(ctx, data, settings, t, p, time) {
  background(ctx, t, "closing", time);

  drawOrb(ctx, 920, 700, 250, t, time);

  smallLabel(ctx, "THE STORY CONTINUES", 90, 160, t.accent);
  text(ctx, "THIS WAS", 80, 490, 112, t.ink, 900);
  text(ctx, "CHAPTER", 80, 610, 112, t.ink, 900);
  text(ctx, "ONE.", 80, 730, 112, t.accent, 900);

  fitText(ctx, settings.name || "Your name", 95, 830, 850, 34, t.ink, 600);
  text(ctx, "Keep creating. Keep connecting. Keep growing.", 95, 900, 23, t.muted, 400);

  rounded(ctx, 90, 1050, 1020, 170, 24, t.panel, t.ink + "22");
  smallLabel(ctx, "YOUR NEXT CHAPTER STARTS NOW", 135, 1110, t.muted, 15);
  text(ctx, "MAKE IT COUNT.", 130, 1180, 58, t.accent, 900);

  text(ctx, "YOUR YEAR. YOUR GROWTH. YOUR STORY.", 95, 1310, 20, t.ink, 700);
}

export function getStoryScenes(data, settings) {
  const scenes = ["cover"];

  if (settings.sections.includes("metrics")) {
    if (settings.metrics.includes("impressions")) scenes.push("reach");
    if (settings.metrics.includes("engagements") || settings.metrics.includes("rate")) {
      scenes.push("engagement");
    }
    if (settings.metrics.includes("followers") || settings.metrics.includes("newFollowers")) {
      scenes.push("growth");
    }
    if ((data.demographics?.audience?.length || data.demographics?.content?.length) &&
        settings.metrics.length) {
      scenes.push("audience");
    }
  }

  if (settings.sections.includes("highlight")) scenes.push("bestPost");
  if (settings.sections.includes("closing")) scenes.push("closing");

  return [...new Set(scenes)];
}

export function drawStoryScene(
  ctx, width, height, scene, data, settings,
  progress = 1, time = 0, index = 0, total = 6
) {
  ctx.save();
  ctx.scale(width / W, height / H);

  // Gentle camera drift creates depth without compromising composition.
  const cameraZoom = 1.004 + Math.sin(time * 0.32) * 0.003;
  ctx.translate(W / 2, H / 2);
  ctx.scale(cameraZoom, cameraZoom);
  ctx.translate(-W / 2, -H / 2);

  const t = THEMES[settings.template] || THEMES.editorial;
  const p = ease(progress);

  const renderers = {
    cover: drawCover,
    reach: drawReach,
    engagement: drawEngagement,
    growth: drawGrowth,
    audience: drawAudience,
    bestPost: drawBestPost,
    closing: drawClosing
  };

  (renderers[scene] || drawCover)(ctx, data, settings, t, p, time);
  drawSceneAtmosphere(ctx, t, time, scene);
  footer(ctx, t, index, total, settings);
  ctx.restore();
}


async function captureStoryScenes(sceneNodes, scenes) {
  if (!Array.isArray(sceneNodes) || sceneNodes.length !== scenes.length || sceneNodes.some(node => !node)) {
    throw new Error("The preview scenes are not ready. Please wait a moment and try again.");
  }
  await document.fonts.ready;
  const captured = [];
  for (const node of sceneNodes) {
    const story = node.querySelector(".react-story") || node;
    captured.push(await toCanvas(story, {
      width: 1200, height: 1500, pixelRatio: 1, cacheBust: true,
      skipAutoScale: true,
      style: { width: "1200px", height: "1500px", animation: "none", transform: "none" }
    }));
  }
  return captured;
}

function paintSceneFrame(ctx, width, height, images, time, perScene = 3.6, transition = 0.65) {
  const index = Math.min(images.length - 1, Math.floor(time / perScene));
  const local = time - index * perScene;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(images[index], 0, 0, width, height);
  if (index > 0 && local < transition) {
    ctx.save();
    ctx.globalAlpha = 1 - Math.max(0, Math.min(1, local / transition));
    ctx.drawImage(images[index - 1], 0, 0, width, height);
    ctx.restore();
  }
}

export async function exportImageCarousel(data, settings, sceneNodes) {
  const scenes = getStoryScenes(data, settings);
  const images = await captureStoryScenes(sceneNodes, scenes);
  const files = {};
  for (let i = 0; i < scenes.length; i++) {
    const canvas = document.createElement("canvas");
    canvas.width = 1800; canvas.height = 2250;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser could not create an image canvas.");
    ctx.drawImage(images[i], 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error(`Could not render slide ${i + 1}.`);
    files[`slide-${String(i + 1).padStart(2, "0")}-${scenes[i]}.png`] = new Uint8Array(await blob.arrayBuffer());
  }
  return new Blob([zipSync(files, { level: 6 })], { type: "application/zip" });
}

export async function exportCoverPng(data, settings, sceneNode) {
  const images = await captureStoryScenes([sceneNode], ["cover"]);
  const canvas = document.createElement("canvas");
  canvas.width = 2400; canvas.height = 3000;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not create an image canvas.");
  ctx.drawImage(images[0], 0, 0, canvas.width, canvas.height);
  return new Promise(resolve => canvas.toBlob(resolve, "image/png"));
}

export async function exportAnimatedGif(data, settings, sceneNodes) {
  const mod = await import("gifenc");
  const api = mod.default || mod["module.exports"] || mod;
  const { GIFEncoder, quantize, applyPalette } = api;
  if (!GIFEncoder || !quantize || !applyPalette) throw new Error("GIF encoder API could not be loaded.");
  const scenes = getStoryScenes(data, settings);
  const images = await captureStoryScenes(sceneNodes, scenes);
  const width = 540, height = 675, fps = 6, perScene = 3.6;
  const frameCount = Math.ceil(scenes.length * perScene * fps);
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Your browser could not create an animation canvas.");
  const gif = GIFEncoder();
  let palette = null;
  for (let frame = 0; frame < frameCount; frame++) {
    paintSceneFrame(ctx, width, height, images, frame / fps, perScene);
    const pixels = ctx.getImageData(0, 0, width, height).data;
    if (!palette) palette = quantize(pixels, 192);
    gif.writeFrame(applyPalette(pixels, palette), width, height, { palette, delay: 1000 / fps, repeat: 0 });
  }
  gif.finish();
  return new Blob([gif.bytes()], { type: "image/gif" });
}

export async function exportStoryVideo(data, settings, onProgress = () => {}, sceneNodes) {
  if (!HTMLCanvasElement.prototype.captureStream || !window.MediaRecorder) throw new Error("Video recording is not supported by this browser.");
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error("Background music is not supported by this browser.");
  const scenes = getStoryScenes(data, settings);
  const images = await captureStoryScenes(sceneNodes, scenes);
  const width = 1080, height = 1350, perScene = 3.6, duration = scenes.length * perScene;
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not create a video canvas.");
  let audioContext, source, stream, recorder;
  try {
    const response = await fetch("/audio/wrapped-theme.mp3");
    if (!response.ok) throw new Error("Could not load the background music file.");
    audioContext = new AudioContextClass();
    await audioContext.resume();
    const audioBuffer = await audioContext.decodeAudioData(await response.arrayBuffer());
    const audioDestination = audioContext.createMediaStreamDestination();
    source = audioContext.createBufferSource();
    source.buffer = audioBuffer; source.loop = true; source.loopStart = 20;
    const gain = audioContext.createGain(); gain.gain.value = 0.18;
    source.connect(gain); gain.connect(audioDestination);
    const audioStart = audioContext.currentTime + 0.05;
    gain.gain.setValueAtTime(0.18, audioStart);
    gain.gain.setValueAtTime(0.18, audioStart + duration - 2.5);
    gain.gain.linearRampToValueAtTime(0, audioStart + duration);
    stream = canvas.captureStream(30);
    stream.addTrack(audioDestination.stream.getAudioTracks()[0]);
    const candidates = ["video/mp4;codecs=h264", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
    const mime = candidates.find(type => MediaRecorder.isTypeSupported(type));
    if (!mime) throw new Error("No supported video format was found.");
    const extension = mime.startsWith("video/mp4") ? "mp4" : "webm";
    recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 10000000 });
    const chunks = [];
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    const stopped = new Promise((resolve, reject) => {
      recorder.onstop = resolve;
      recorder.onerror = () => reject(new Error("Video recording failed."));
    });
    source.start(audioStart, 20); recorder.start(250);
    const started = performance.now();
    await new Promise((resolve, reject) => {
      function render(now) {
        try {
          const time = Math.min((now - started) / 1000, duration);
          paintSceneFrame(ctx, width, height, images, time, perScene);
          onProgress(Math.round(time / duration * 100));
          if (time < duration) requestAnimationFrame(render); else resolve();
        } catch (error) { reject(error); }
      }
      requestAnimationFrame(render);
    });
    recorder.stop(); await stopped;
    return { blob: new Blob(chunks, { type: mime }), extension };
  } finally {
    if (recorder && recorder.state !== "inactive") recorder.stop();
    if (source) { try { source.stop(); } catch (error) { console.warn("Audio source cleanup:", error); } }
    if (stream) stream.getTracks().forEach(track => track.stop());
    if (audioContext && audioContext.state !== "closed") await audioContext.close();
  }
}
