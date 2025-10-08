import { getMongoDb } from '../utils/mongo'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ title: string; content: string }>(event)
  if (!body?.title || !body?.content) {
    throw createError({ statusCode: 400, statusMessage: 'title and content are required' })
  }

  const db = await getMongoDb()
  const now = new Date()
  const result = await db.collection('notes').insertOne({
    title: body.title,
    content: body.content,
    createdAt: now,
    updatedAt: now,
  })
  return { _id: result.insertedId, ...body, createdAt: now, updatedAt: now }
})


