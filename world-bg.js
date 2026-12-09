(function () {
  const aura = document.createElement('div');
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
  let w, h, nodes = [], angleY = 0, targetAngleY = 0, targetTiltX = 0.25, tiltX = 0.25;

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
    const total = 150, goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2, r = Math.sqrt(1 - y * y), theta = goldenAngle * i;
      nodes.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    angleY += (targetAngleY - angleY) * 0.04 + 0.0005;
    tiltX += (targetTiltX - tiltX) * 0.04;
    const radius = Math.min(w, h) * 0.55, cx = w * 0.52, cy = h * 0.5;
    const cosY = Math.cos(angleY), sinY = Math.sin(angleY), cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
    const proj = nodes.map(n => {
      const x1 = n.x * cosY - n.z * sinY, z1 = n.z * cosY + n.x * sinY;
      const y2 = n.y * cosX - z1 * sinX, z2 = z1 * cosX + n.y * sinX;
      const scale = 1.6 / (2.2 - z2);
      return { sx: cx + x1 * radius * scale, sy: cy + y2 * radius * scale, z: z2, scale };
    });
    for (let i = 0; i < proj.length; i++) {
      const a = proj[i]; if (a.z < -0.35) continue;
      for (let j = i + 1; j < proj.length; j++) {
        const b = proj[j]; if (b.z < -0.35) continue;
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < radius * 0.34) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(16,185,129,${(1 - d / (radius * 0.34)) * (a.z > 0 ? 0.3 : 0.1)})`;
          ctx.lineWidth = 1.1; ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        }
      }
      ctx.beginPath(); ctx.arc(a.sx, a.sy, 1.8 * a.scale, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(52,211,153,${a.z > 0 ? 0.75 : 0.2})`; ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', init);
  init(); draw();
})();