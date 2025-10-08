import { ObjectId } from 'mongodb'
import { getMongoDb } from '../../utils/mongo'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody<{ title?: string; content?: string }>(event)
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'id is required' })
  }
  const db = await getMongoDb()
  const _id = new ObjectId(id)
  const update = {
    ...(body.title !== undefined ? { title: body.title } : {}),
    ...(body.content !== undefined ? { content: body.content } : {}),
    updatedAt: new Date(),
  }
  await db.collection('notes').updateOne({ _id }, { $set: update })
  const updated = await db.collection('notes').findOne({ _id })
  return updated
})


