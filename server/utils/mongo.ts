import { MongoClient, Db } from 'mongodb'

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function getMongoDb(): Promise<Db> {
  if (cachedDb) {
    return cachedDb
  }

  const config = useRuntimeConfig()
  const uri = config.mongodbUri
  const dbName = config.mongodbDb

  if (!uri || !dbName) {
    throw new Error('Missing MongoDB configuration. Set MONGODB_URI and MONGODB_DB')
  }

  if (!cachedClient) {
    cachedClient = new MongoClient(uri)
  }

  if (!cachedClient.topology?.isConnected()) {
    await cachedClient.connect()
  }

  cachedDb = cachedClient.db(dbName)
  return cachedDb
}

export async function closeMongo(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close()
    cachedClient = null
    cachedDb = null
  }
}


