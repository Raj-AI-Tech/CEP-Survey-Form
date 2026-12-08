import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { submitToGoogleFormVerified } from './server/submitCore.mjs';

function cepSurveyApiPlugin() {
  return {
    name: 'cep-survey-api',
    configureServer(server) {
      server.middlewares.use('/api/submit', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const rawBuffer = Buffer.concat(chunks);
          const contentType = req.headers['content-type'] || '';

          let payload;
          if (contentType.includes('application/x-www-form-urlencoded')) {
            const params = new URLSearchParams(rawBuffer.toString('utf8'));
            payload = [...params.entries()];
          } else if (contentType.includes('multipart/form-data')) {
            const request = new Request('http://localhost/api/submit', {
              method: 'POST',
              headers: { 'content-type': contentType },
              body: rawBuffer,
            });
            const formData = await request.formData();
            payload = [...formData.entries()].map(([k, v]) => [k, String(v)]);
          } else if (contentType.includes('application/json')) {
            const parsed = JSON.parse(rawBuffer.toString('utf8'));
            payload = parsed.answers ?? parsed;
          } else {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: false,
                verified: false,
                message: 'Unsupported Content-Type',
              })
            );
            return;
          }

          const result = await submitToGoogleFormVerified(payload);
          res.statusCode = result.status;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(result));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              ok: false,
              verified: false,
              status: 500,
              message:
                err instanceof Error
                  ? err.message
                  : 'Unexpected error processing submission.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), cepSurveyApiPlugin()],
});
