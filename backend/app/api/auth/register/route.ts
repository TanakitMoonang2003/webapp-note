import { NextResponse } from 'next/server'
import { getDb } from '../../../../lib/mongo'
import { hashPassword, signJwt } from '../../../../lib/auth'

export async function POST(req: Request) {
  const { 
    email, 
    password, 
    firstName, 
    lastName, 
    phone, 
    address, 
    dateOfBirth, 
    gender, 
    occupation, 
    interests 
  } = await req.json()
  
  if (!email || !password) return NextResponse.json({ message: 'email and password required' }, { status: 400 })

  const db = await getDb()
  const existing = await db.collection('users').findOne({ email })
  if (existing) return NextResponse.json({ message: 'email already registered' }, { status: 409 })

  const passwordHash = await hashPassword(password)
  const now = new Date()
  
  const userData = {
    email,
    passwordHash,
    firstName: firstName || '',
    lastName: lastName || '',
    phone: phone || '',
    address: address || '',
    dateOfBirth: dateOfBirth || null,
    gender: gender || '',
    occupation: occupation || '',
    interests: interests || [],
    role: 'user',
    isActive: true,
    createdAt: now,
    updatedAt: now,
    lastLoginAt: null
  }
  
  const result = await db.collection('users').insertOne(userData)
  const token = signJwt({ sub: String(result.insertedId), email, role: 'user' })

  const res = NextResponse.json({ ok: true })
  res.cookies.set('token', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 })
  return res
}


