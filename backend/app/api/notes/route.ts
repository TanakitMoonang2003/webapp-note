import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getDb } from '../../../lib/mongo'
import { verifyJwt } from '../../../lib/auth'

export async function GET() {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  const payload = verifyJwt<{ sub: string }>(token)

  const db = await getDb()
  const notes = await db.collection('notes').find({ userId: payload.sub }).sort({ _id: -1 }).toArray()
  return NextResponse.json(notes)
}

export async function POST(req: Request) {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  const payload = verifyJwt<{ sub: string }>(token)

  const { title, content } = await req.json()
  if (!title || !content) return NextResponse.json({ message: 'title and content required' }, { status: 400 })
  const db = await getDb()
  const now = new Date()
  const doc = { userId: payload.sub, title, content, createdAt: now, updatedAt: now }
  const result = await db.collection('notes').insertOne(doc)
  return NextResponse.json({ _id: result.insertedId, ...doc })
}


