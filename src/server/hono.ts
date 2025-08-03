import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

const baseApp = new Hono().basePath("/api")

export const app = baseApp.use('*', logger())
.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))

.get('/hello', (c) => {
  return c.json({ message: 'Hello from Hono!' })
})

.get('/users', (c) => {
  return c.json([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ])
})

.get('/users/:id', (c) => {
  const id = c.req.param('id')
  return c.json({ id, name: `User ${id}`, email: `user${id}@example.com` })
})

.post('/users', async (c) => {
  const body = await c.req.json()
  return c.json({ 
    message: 'User created', 
    user: { ...body, id: Date.now() } 
  }, 201)
})

.get('/status', (c) => {
  return c.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    runtime: 'bun',
  })
})

.notFound((c) => {
  return c.json({ error: 'Not Found' }, 404)
})

.onError((err, c) => {
  console.error(`${err}`)
  return c.json({ error: 'Internal Server Error' }, 500)
})