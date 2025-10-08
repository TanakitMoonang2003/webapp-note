import { ObjectId } from 'mongodb'
import { getMongoDb } from '../../utils/mongo'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'id is required' })
  }
  const db = await getMongoDb()
  const _id = new ObjectId(id)
  await db.collection('notes').deleteOne({ _id })
  return { ok: true }
})


