import { submitToGoogleFormVerified } from '../server/submitCore.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, verified: false, message: 'Method not allowed' });
    return;
  }

  try {
    const contentType = req.headers['content-type'] || '';
    let payload;

    if (typeof req.body === 'string' && contentType.includes('application/x-www-form-urlencoded')) {
      payload = [...new URLSearchParams(req.body).entries()];
    } else if (contentType.includes('multipart/form-data')) {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const request = new Request('http://localhost/api/submit', {
        method: 'POST',
        headers: { 'content-type': contentType },
        body: Buffer.concat(chunks),
      });
      const formData = await request.formData();
      payload = [...formData.entries()].map(([k, v]) => [k, String(v)]);
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body.answers ?? req.body;
    } else {
      res.status(400).json({ ok: false, verified: false, message: 'Unsupported request body' });
      return;
    }

    const result = await submitToGoogleFormVerified(payload);
    res.status(result.status).json(result);
  } catch (err) {
    res.status(500).json({
      ok: false,
      verified: false,
      status: 500,
      message: err instanceof Error ? err.message : 'Unexpected server error',
    });
  }
}
