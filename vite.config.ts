import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function localConsultationApiPlugin(): Plugin {
  return {
    name: 'local-consultation-api',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '')
      Object.assign(process.env, env)
      if (!process.env.DB_CLIENT && !process.env.DATABASE_URL && !process.env.DB_HOST) {
        process.env.DB_CLIENT = 'sqlite'
      }

      server.middlewares.use('/api/consultation', async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'POST') {
          return next()
        }

        try {
          Object.assign(process.env, loadEnv('development', process.cwd(), ''))
          const mod = (await server.ssrLoadModule('/api/consultation.ts')) as {
            GET: () => Promise<Response>
            POST: (request: Request) => Promise<Response>
          }

          let webRes: Response
          if (req.method === 'GET') {
            webRes = await mod.GET()
          } else {
            const chunks: Buffer[] = []
            for await (const chunk of req) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
            }
            const rawBody = Buffer.concat(chunks).toString('utf8')
            const webReq = new Request('http://localhost/api/consultation', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: rawBody,
            })
            webRes = await mod.POST(webReq)
          }

          res.statusCode = webRes.status
          webRes.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(await webRes.text())
        } catch (err) {
          console.error('Local /api/consultation error:', err)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Local API execution failed.' }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localConsultationApiPlugin()],
})