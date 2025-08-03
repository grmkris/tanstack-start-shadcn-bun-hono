import { createServerFileRoute } from '@tanstack/react-start/server'
import { app } from '../../server/hono'

export const ServerRoute = createServerFileRoute('/api/$').methods({
  GET: async ({ request }) => {
    return app.fetch(request)
  },
  POST: async ({ request }) => {
    return app.fetch(request)
  },
  PUT: async ({ request }) => {
    return app.fetch(request)
  },
  DELETE: async ({ request }) => {
    return app.fetch(request)
  },
  PATCH: async ({ request }) => {
    return app.fetch(request)
  },
  OPTIONS: async ({ request }) => {
    return app.fetch(request)
  },
})