import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ObjectId } from 'mongodb'
import { getDb } from '../../../../lib/mongo'
import { verifyJwt } from '../../../../lib/auth'

export async function PUT(_req: Request, { params }: { params: { id: string } }) {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  const payload = verifyJwt<{ sub: string }>(token)

  const db = await getDb()
  const _id = new ObjectId(params.id)
  const body = await _req.json()
  const update: any = { updatedAt: new Date() }
  if (body.title !== undefined) update.title = body.title
  if (body.content !== undefined) update.content = body.content
  await db.collection('notes').updateOne({ _id, userId: payload.sub }, { $set: update })
  const updated = await db.collection('notes').findOne({ _id, userId: payload.sub })
  return NextResponse.json(updated)
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  const payload = verifyJwt<{ sub: string }>(token)

  const db = await getDb()
  const _id = new ObjectId(params.id)
  await db.collection('notes').deleteOne({ _id, userId: payload.sub })
  return NextResponse.json({ ok: true })
}


