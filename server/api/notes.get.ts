import { getMongoDb } from '../utils/mongo'

export default defineEventHandler(async () => {
  const db = await getMongoDb()
  const notes = await db.collection('notes').find({}).sort({ _id: -1 }).toArray()
  return notes
})


