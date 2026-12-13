import { buildServer } from '../../src/server'
import { register } from 'prom-client'
import type { FastifyInstance } from 'fastify'

export let app: FastifyInstance
let _queryCount = 0

export function resetQueryCount() {
  _queryCount = 0
}

export function getQueryCount() {
  return _queryCount
}

beforeAll(async () => {
  // Reset prom-client global registry so fastify-metrics can re-register default
  // metrics in each test file under singleFork mode (TD-17).
  register.clear()
  app = await buildServer()
  await app.ready()
  // PrismaClient Fastify declaration lacks log-config generics; cast needed for $on('query').
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(app.prisma as any).$on('query', () => { _queryCount++ })
})

afterAll(async () => {
  await app.close()
})