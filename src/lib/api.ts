import { hc } from 'hono/client'
import type { app } from '../server/hono'

export const client = hc<typeof app>("/")