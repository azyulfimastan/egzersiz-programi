// Login background image (generated with Gemini), kept in the private Blob store.
const { put, get } = require('@vercel/blob');
const PATH = 'bg/hero.jpg';
const crypto = require('crypto');
const TOKEN_HASH = 'b8de1fd68702353673a30fcf56a73740e2c2a2b704683349511d4e103a36bfe5';

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const r = await get(PATH, { access: 'private' });
      if (!r || !r.stream) { res.setHeader('Cache-Control', 'no-store'); return res.status(404).end(); }
      const buf = Buffer.from(await new Response(r.stream).arrayBuffer());
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(buf);
    }
    if (req.method === 'POST') {
      const tok = String(req.headers['x-token'] || '');
      if (crypto.createHash('sha256').update(tok).digest('hex') !== TOKEN_HASH) return res.status(401).json({ error: 'auth' });
      let body = req.body;
      if (typeof body === 'string') body = JSON.parse(body);
      const buf = Buffer.from(String(body && body.b64 || ''), 'base64');
      if (buf.length < 1000 || buf.length > 3500000 || buf[0] !== 0xff || buf[1] !== 0xd8) return res.status(400).json({ error: 'bad image' });
      await put(PATH, buf, { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'image/jpeg' });
      return res.status(200).json({ ok: true, size: buf.length });
    }
    return res.status(405).end();
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message || e) });
  }
};
