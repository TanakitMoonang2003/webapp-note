import { getMongoDb } from '../utils/mongo'

export default defineEventHandler(async () => {
  try {
    const db = await getMongoDb()
    await db.command({ ping: 1 })
    return { status: 'ok' }
  } catch (e) {
    return { status: 'error', message: (e as Error).message }
  }
})


