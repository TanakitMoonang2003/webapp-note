import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ObjectId } from 'mongodb'
import { getDb } from '../../../../lib/mongo'
import { verifyJwt } from '../../../../lib/auth'

// Get all registrants (admin only)
export async function GET() {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  
  const payload = verifyJwt<{ sub: string; email: string; role?: string }>(token)
  
  // Check if user is admin (you can implement role-based access control)
  const db = await getDb()
  const user = await db.collection('users').findOne({ _id: new ObjectId(payload.sub) })
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: 'forbidden' }, { status: 403 })
  }

  const registrants = await db.collection('users').find(
    {},
    { 
      projection: { 
        passwordHash: 0, // Exclude password hash
        _id: 1,
        email: 1,
        firstName: 1,
        lastName: 1,
        phone: 1,
        address: 1,
        dateOfBirth: 1,
        gender: 1,
        occupation: 1,
        interests: 1,
        createdAt: 1,
        lastLoginAt: 1,
        isActive: 1,
        role: 1
      }
    }
  ).sort({ createdAt: -1 }).toArray()

  return NextResponse.json(registrants)
}

// Update registrant data (admin only)
export async function PUT(req: Request) {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  
  const payload = verifyJwt<{ sub: string; email: string; role?: string }>(token)
  
  const db = await getDb()
  const user = await db.collection('users').findOne({ _id: new ObjectId(payload.sub) })
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: 'forbidden' }, { status: 403 })
  }

  const { userId, ...updateData } = await req.json()
  if (!userId) return NextResponse.json({ message: 'userId required' }, { status: 400 })

  const result = await db.collection('users').updateOne(
    { _id: new ObjectId(userId) },
    { $set: { ...updateData, updatedAt: new Date() } }
  )

  if (result.matchedCount === 0) {
    return NextResponse.json({ message: 'user not found' }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
