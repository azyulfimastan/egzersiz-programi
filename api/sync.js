// Be Stronger cloud backup: one private JSON blob per profile.
const { put, get } = require('@vercel/blob');
const crypto = require('crypto');

const HASH = {
  ahmet: 'f0e264f5cba40e060332bcd1df862f98bcaae6e4749f288d28998624508fe0b1',
  beata: '618d663af0f1ec88a5a19defa65a2f80d06582a832510b12f475d80870bdb3ab'
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const p = String((req.query && req.query.p) || '');
  const pw = String(req.headers['x-pw'] || '').trim().toLowerCase();
  if (!HASH[p] || crypto.createHash('sha256').update(pw).digest('hex') !== HASH[p]) {
    return res.status(401).json({ error: 'auth' });
  }
  const path = `sync/${p}.json`;
  try {
    if (req.method === 'GET') {
      const r = await get(path, { access: 'private', useCache: false });
      if (!r || !r.stream) return res.status(200).json({});
      const txt = await new Response(r.stream).text();
      res.setHeader('Content-Type', 'application/json');
      return res.status(200).send(txt || '{}');
    }
    if (req.method === 'PUT' || req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') body = JSON.parse(body || '{}');
      const txt = JSON.stringify(body || {});
      if (txt.length > 500000) return res.status(413).json({ error: 'too large' });
      await put(path, txt, { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
      return res.status(200).json({ ok: true, t: Date.now() });
    }
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message || e) });
  }
};
