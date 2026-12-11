export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/teklif") {
      try {
        if (request.method === "GET") {
          const { results } = await env.DB.prepare(
            "SELECT id, ad_soyad, eposta, telefon, mesaj, durum, created_at FROM teklifler ORDER BY id DESC"
          ).all();
          return Response.json({ ok: true, data: results });
        }

        if (request.method === "POST") {
          const { ad_soyad, eposta, telefon, mesaj } = await request.json();
          if (!ad_soyad || !eposta || !mesaj) {
            return Response.json({ ok: false, error: "Eksik alanlar var" }, { status: 400 });
          }
          await env.DB.prepare(
            "INSERT INTO teklifler (ad_soyad, eposta, telefon, mesaj) VALUES (?, ?, ?, ?)"
          ).bind(ad_soyad, eposta, telefon || "", mesaj).run();
          return Response.json({ ok: true });
        }

        if (request.method === "PATCH") {
          const { id, durum } = await request.json();
          await env.DB.prepare("UPDATE teklifler SET durum = ? WHERE id = ?").bind(durum, id).run();
          return Response.json({ ok: true });
        }

        if (request.method === "DELETE") {
          const { id, all } = await request.json();
          if (all) {
            await env.DB.prepare("DELETE FROM teklifler").run();
          } else if (id) {
            await env.DB.prepare("DELETE FROM teklifler WHERE id = ?").bind(id).run();
          }
          return Response.json({ ok: true });
        }
      } catch (err) {
        return Response.json({ ok: false, error: err.message }, { status: 500 });
      }
    }

    if (url.pathname === "/api/ziyaret") {
      try {
        await env.DB.prepare(
          "CREATE TABLE IF NOT EXISTS ziyaretler (id INTEGER PRIMARY KEY AUTOINCREMENT, sayfa TEXT, cihaz TEXT, tarayici TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
        ).run();

        if (request.method === "POST") {
          const { sayfa, cihaz, tarayici } = await request.json();
          await env.DB.prepare(
            "INSERT INTO ziyaretler (sayfa, cihaz, tarayici) VALUES (?, ?, ?)"
          ).bind(sayfa || "/", cihaz || "Masaüstü", tarayici || "Bilinmiyor").run();
          return Response.json({ ok: true });
        }

        if (request.method === "GET") {
          const { results } = await env.DB.prepare(
            "SELECT id, sayfa, cihaz, tarayici, created_at FROM ziyaretler ORDER BY id DESC LIMIT 50"
          ).all();
          const totalRow = await env.DB.prepare("SELECT COUNT(*) as total FROM ziyaretler").first();
          const todayRow = await env.DB.prepare("SELECT COUNT(*) as today FROM ziyaretler WHERE date(created_at) = date('now')").first();
          return Response.json({
            ok: true,
            total: totalRow?.total || 0,
            today: todayRow?.today || 0,
            recent: results || []
          });
        }
      } catch (err) {
        return Response.json({ ok: false, error: err.message }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
