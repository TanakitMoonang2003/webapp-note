import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ObjectId } from 'mongodb'
import { getDb } from '../../../../lib/mongo'
import { verifyJwt } from '../../../../lib/auth'

// Get user profile
export async function GET() {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  
  const payload = verifyJwt<{ sub: string; email: string }>(token)
  
  const db = await getDb()
  const user = await db.collection('users').findOne(
    { _id: new ObjectId(payload.sub) },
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
  )

  if (!user) {
    return NextResponse.json({ message: 'user not found' }, { status: 404 })
  }

  return NextResponse.json(user)
}

// Update user profile
export async function PUT(req: Request) {
  const jar = cookies()
  const token = jar.get('token')?.value
  if (!token) return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
  
  const payload = verifyJwt<{ sub: string; email: string }>(token)
  
  const db = await getDb()
  const updateData = await req.json()
  
  // Remove sensitive fields that shouldn't be updated through this endpoint
  delete updateData.passwordHash
  delete updateData.role
  delete updateData._id
  delete updateData.createdAt
  
  const result = await db.collection('users').updateOne(
    { _id: new ObjectId(payload.sub) },
    { $set: { ...updateData, updatedAt: new Date() } }
  )

  if (result.matchedCount === 0) {
    return NextResponse.json({ message: 'user not found' }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
