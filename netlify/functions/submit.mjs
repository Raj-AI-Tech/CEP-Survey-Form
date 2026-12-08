import { submitToGoogleFormVerified } from '../../server/submitCore.mjs';

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json(
      { ok: false, verified: false, message: 'Method not allowed' },
      { status: 405 }
    );
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    let payload;

    if (contentType.includes('application/x-www-form-urlencoded')) {
      const text = await req.text();
      payload = [...new URLSearchParams(text).entries()];
    } else if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      payload = [...formData.entries()].map(([k, v]) => [k, String(v)]);
    } else if (contentType.includes('application/json')) {
      const parsed = await req.json();
      payload = parsed?.answers ?? parsed;
    } else {
      return Response.json(
        {
          ok: false,
          verified: false,
          status: 400,
          message: 'Unsupported Content-Type',
        },
        { status: 400 }
      );
    }

    const result = await submitToGoogleFormVerified(payload);
    return Response.json(result, {
      status: result.status,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    return Response.json(
      {
        ok: false,
        verified: false,
        status: 500,
        message:
          err instanceof Error
            ? err.message
            : 'Unexpected error processing submission.',
      },
      { status: 500 }
    );
  }
};
