// Login background image (generated with Gemini), kept in the private Blob store.
const { get } = require('@vercel/blob');
const PATH = 'bg/hero.jpg';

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
    return res.status(405).end();
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message || e) });
  }
};
