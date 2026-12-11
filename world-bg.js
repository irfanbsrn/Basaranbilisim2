(function () {
  const aura = document.createElement('div');
  // Log subpage visit to Cloudflare D1
  (function () {
    const ua = navigator.userAgent;
    const cihaz = /Mobi|Android|iPhone/i.test(ua) ? 'Mobil' : 'Masaüstü';
    const tarayici = /Edg/i.test(ua) ? 'Edge' : /Chrome/i.test(ua) ? 'Chrome' : /Firefox/i.test(ua) ? 'Firefox' : /Safari/i.test(ua) ? 'Safari' : 'Diğer';
    fetch('/api/ziyaret', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sayfa: location.pathname, cihaz, tarayici })
    }).catch(() => {});
  })();
  aura.style.cssText = 'position:fixed;width:380px;height:380px;border-radius:50%;pointer-events:none;z-index:0;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(52,211,153,0.16) 0%,rgba(16,185,129,0.06) 45%,transparent 72%);transition:left 0.08s ease-out,top 0.08s ease-out;';
  document.body.prepend(aura);

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:0;pointer-events:none;';
  document.body.prepend(canvas);

  const wrap = document.querySelector('.wrap');
  if (wrap) {
    wrap.style.position = 'relative';
    wrap.style.zIndex = '1';
    wrap.style.minHeight = 'calc(100vh - 220px)';
  }

  // Inject matching Header
  const header = document.createElement('header');
  header.style.cssText = 'position:sticky;top:14px;z-index:50;padding:0 16px;';
  header.innerHTML = `
    <div style="max-width:1160px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;height:62px;padding:0 18px;background:rgba(10,16,22,0.78);backdrop-filter:blur(20px);border:1px solid rgba(16,185,129,0.22);border-radius:999px;">
      <a href="index.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:#fff;font-weight:700;font-size:1.05rem;">
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none"><rect x="2" y="2" width="28" height="28" rx="7" stroke="#10b981" stroke-width="2" fill="rgba(16,185,129,0.12)"/><text x="16" y="20" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-weight="800" font-size="11">BB</text></svg>
        Başaran Bilişim
      </a>
      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
        <a href="frontend.html" style="color:#94a3b8;text-decoration:none;font-size:0.88rem;">Frontend</a>
        <a href="backend.html" style="color:#94a3b8;text-decoration:none;font-size:0.88rem;">Backend</a>
        <a href="surec.html" style="color:#94a3b8;text-decoration:none;font-size:0.88rem;">Süreç</a>
        <a href="sss.html" style="color:#94a3b8;text-decoration:none;font-size:0.88rem;">SSS</a>
        <a href="iletisim.html" style="background:#10b981;color:#04070a;font-weight:700;font-size:0.85rem;padding:8px 16px;border-radius:999px;text-decoration:none;">İletişim →</a>
      </div>
    </div>`;
  document.body.prepend(header);

  // Inject matching 3-column Footer
  const footer = document.createElement('footer');
  footer.style.cssText = 'position:relative;z-index:1;border-top:1px solid rgba(16,185,129,0.2);background:rgba(6,10,15,0.9);backdrop-filter:blur(16px);padding:56px 24px 28px;margin-top:48px;color:#94a3b8;font-size:0.88rem;';
  footer.innerHTML = `
    <div style="max-width:1160px;margin:0 auto;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px;margin-bottom:36px;">
        <div>
          <a href="index.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:#fff;font-weight:700;font-size:1.05rem;margin-bottom:12px;">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none"><rect x="2" y="2" width="28" height="28" rx="7" stroke="#10b981" stroke-width="2" fill="rgba(16,185,129,0.12)"/><text x="16" y="20" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-weight="800" font-size="11">BB</text></svg>
            Başaran Bilişim
          </a>
          <p style="color:#94a3b8;font-size:0.9rem;max-width:300px;margin:0;">Özel yazılım mimarisi, otonom yapay zekâ sistemleri ve yüksek performanslı dijital ürünler geliştiren teknoloji stüdyosu.</p>
        </div>
        <div>
          <h4 style="color:#fff;margin:0 0 14px;font-size:0.95rem;">Hızlı Menü</h4>
          <div style="display:grid;gap:8px;">
            <a href="frontend.html" style="color:#94a3b8;text-decoration:none;">Frontend Mühendisliği</a>
            <a href="backend.html" style="color:#94a3b8;text-decoration:none;">Backend &amp; Bulut</a>
            <a href="surec.html" style="color:#94a3b8;text-decoration:none;">Çalışma Süreci</a>
            <a href="sss.html" style="color:#94a3b8;text-decoration:none;">Sık Sorulan Sorular</a>
            <a href="iletisim.html" style="color:#94a3b8;text-decoration:none;">İletişim</a>
          </div>
        </div>
        <div>
          <h4 style="color:#fff;margin:0 0 14px;font-size:0.95rem;">İletişim &amp; Sosyal</h4>
          <div style="display:grid;gap:8px;">
            <a href="tel:+905442172365" style="color:#94a3b8;text-decoration:none;">0544 217 23 65</a>
            <a href="mailto:info@basaranbilisim.com" style="color:#94a3b8;text-decoration:none;">info@basaranbilisim.com</a>
            <a href="https://www.instagram.com/basaran_bilisim/" target="_blank" rel="noopener noreferrer" style="color:#34d399;text-decoration:none;">Instagram (@basaran_bilisim) ↗</a>
          </div>
        </div>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <span>© 2026 Başaran Bilişim. Tüm hakları saklıdır.</span>
        <span style="font-family:'JetBrains Mono',monospace;color:#34d399;">● SİSTEMLER AKTİF // 2026</span>
      </div>
    </div>`;
  document.body.appendChild(footer);

  const ctx = canvas.getContext('2d');
  let w, h, nodes = [], miniNodes = [], bbPieces = [], angleY = 0, targetAngleY = 0, targetTiltX = 0.25, tiltX = 0.25, flowTime = 0, introT = 0;

  // Sample 50+ pixel pieces forming the exact "BB" letters
  (function buildBBPieces() {
    const off = document.createElement('canvas');
    off.width = 90; off.height = 44;
    const octx = off.getContext('2d');
    octx.font = '800 34px "Inter", sans-serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillStyle = '#fff';
    octx.fillText('BB', 45, 22);
    const data = octx.getImageData(0, 0, 90, 44).data;
    const pts = [];
    for (let y = 0; y < 44; y += 3) {
      for (let x = 0; x < 90; x += 3) {
        if (data[(y * 90 + x) * 4 + 3] > 128) {
          pts.push({ tx: x - 45, ty: y - 26 });
        }
      }
    }
    // Pick ~50 evenly distributed pieces
    const step = Math.max(1, Math.floor(pts.length / 50));
    for (let i = 0; i < pts.length && bbPieces.length < 50; i += step) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 260 + Math.random() * 260;
      bbPieces.push({
        tx: pts[i].tx,
        ty: pts[i].ty,
        sx: Math.cos(ang) * dist,
        sy: Math.sin(ang) * dist
      });
    }
  })();

  window.addEventListener('mousemove', e => {
    aura.style.left = e.clientX + 'px';
    aura.style.top = e.clientY + 'px';
    targetAngleY = ((e.clientX / window.innerWidth) - 0.5) * Math.PI * 2;
    targetTiltX = ((e.clientY / window.innerHeight) - 0.5) * Math.PI * 0.8;
  });

  function init() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    nodes = [];
    const total = 180, goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const symbols = ['JS', 'TS', 'PY', 'GO', 'AI', '<>', '{}', 'SQL', 'API', '⚛'];
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2, r = Math.sqrt(1 - y * y), theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        pulse: Math.random() * Math.PI * 2,
        symbol: i % 11 === 0 ? symbols[Math.floor(Math.random() * symbols.length)] : null
      });
    }
    miniNodes = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.2 + 0.9
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < miniNodes.length; i++) {
      const m = miniNodes[i];
      m.x += m.vx; m.y += m.vy;
      if (m.x < 0 || m.x > w) m.vx *= -1;
      if (m.y < 0 || m.y > h) m.vy *= -1;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.35)';
      ctx.fill();
      for (let j = i + 1; j < miniNodes.length; j++) {
        const m2 = miniNodes[j];
        const md = Math.hypot(m.x - m2.x, m.y - m2.y);
        if (md < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - md / 120) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m2.x, m2.y);
          ctx.stroke();
        }
      }
    }

    angleY += (targetAngleY - angleY) * 0.04 + 0.0005;
    tiltX += (targetTiltX - tiltX) * 0.04;
    flowTime += 0.0014;
    if (introT < 1) introT = Math.min(1, introT + 0.0065);
    const ease = 1 - Math.pow(1 - introT, 3);
    const scatter = (1 - ease) * 380;

    const radius = Math.min(w, h) * 0.58, cx = w * 0.52, cy = h * 0.5;
    const cosY = Math.cos(angleY), sinY = Math.sin(angleY), cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);

    const t = (Math.sin(angleY * 3.2) + 1) / 2;
    const c1 = [0, 255, 170], c2 = [217, 70, 239], c3 = [56, 189, 248];
    let rgb;
    if (t < 0.5) {
      const k = t * 2;
      rgb = c1.map((v, i) => Math.round(v + (c2[i] - v) * k));
    } else {
      const k = (t - 0.5) * 2;
      rgb = c2.map((v, i) => Math.round(v + (c3[i] - v) * k));
    }
    const dynColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    const dynGlow = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 1)`;

    ctx.save();
    ctx.translate(cx, cy);
    const pulseScale = 1 + Math.sin(angleY * 2) * 0.03;
    ctx.scale(pulseScale, pulseScale * Math.cos(tiltX * 0.35));

    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(4, 7, 10, 0.72)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = dynColor;
    ctx.stroke();

    ctx.save();
    ctx.rotate(angleY * 2);
    ctx.beginPath();
    ctx.setLineDash([6, 8]);
    ctx.arc(0, 0, 58, 0, Math.PI * 2);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = dynColor;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.globalAlpha = 1;
    ctx.shadowColor = dynGlow;
    ctx.shadowBlur = 16;
    ctx.fillStyle = dynColor;
    ctx.font = '800 32px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('B', -10 - scatter * 0.9, -4 - scatter * 0.9);
    ctx.fillText('B', 10 + scatter * 0.9, -4 + scatter * 0.9);

    ctx.shadowBlur = 0;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = dynColor;
    ctx.fillText('{', -32 - scatter, -4);
    ctx.fillText('}', 32 + scatter, -4);

    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillStyle = dynColor;
    ctx.fillText('JS • PY • TS • GO', 0, 23 + scatter * 0.5);
    ctx.restore();

    const proj = nodes.map(n => {
      n.pulse += 0.03;
      const x1 = n.x * cosY - n.z * sinY, z1 = n.z * cosY + n.x * sinY;
      const y2 = n.y * cosX - z1 * sinX, z2 = z1 * cosX + n.y * sinX;
      const scale = 1.6 / (2.2 - z2);
      return { sx: cx + x1 * radius * scale, sy: cy + y2 * radius * scale, z: z2, scale, p: n.pulse, symbol: n.symbol };
    });

    for (let i = 0; i < proj.length; i++) {
      const a = proj[i]; if (a.z < -0.35) continue;

      if (a.symbol && a.z > 0.15) {
        const dx = a.sx - cx, dy = a.sy - cy, len = Math.hypot(dx, dy);
        if (len > 45) {
          const ux = dx / len, uy = dy / len;
          const startX = cx + ux * 46, startY = cy + uy * 46;
          const endX = a.sx - ux * 14, endY = a.sy - uy * 14;
          const codeStream = ['JS', 'PY', 'TS', 'GO', 'AI', '<>', '{}'];
          const steps = 4;
          ctx.font = '800 12px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dynColor;
          const flowOffset = flowTime % 1;
          for (let s = 0; s < steps; s++) {
            const st = ((s / steps) + flowOffset) % 1;
            ctx.fillText(codeStream[(i + s) % codeStream.length], startX + (endX - startX) * st, startY + (endY - startY) * st);
          }
          const headLen = 10, ang = Math.atan2(dy, dx);
          ctx.beginPath();
          ctx.moveTo(endX, endY);
          ctx.lineTo(endX - headLen * Math.cos(ang - Math.PI / 6), endY - headLen * Math.sin(ang - Math.PI / 6));
          ctx.lineTo(endX - headLen * Math.cos(ang + Math.PI / 6), endY - headLen * Math.sin(ang + Math.PI / 6));
          ctx.closePath();
          ctx.fillStyle = dynColor;
          ctx.fill();
        }
      }

      for (let j = i + 1; j < proj.length; j++) {
        const b = proj[j]; if (b.z < -0.35) continue;
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < radius * 0.34) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(16,185,129,${(1 - d / (radius * 0.34)) * (a.z > 0 ? 0.32 : 0.12)})`;
          ctx.lineWidth = 1.1; ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        }
      }

      const dotAlpha = a.z > 0 ? 0.8 : 0.22;
      if (a.symbol && a.z > -0.1) {
        const fSize = Math.max(11, Math.round(13 * a.scale));
        ctx.font = `700 ${fSize}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgba(52, 211, 153, ${dotAlpha})`;
        ctx.fillText(a.symbol, a.sx, a.sy);
      } else {
        const dotR = (1.8 + Math.sin(a.p) * 0.6) * a.scale;
        ctx.beginPath(); ctx.arc(a.sx, a.sy, Math.max(0.8, dotR), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52,211,153,${dotAlpha})`; ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', init);
  init(); draw();
})();
