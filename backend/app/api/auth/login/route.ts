import { NextResponse } from 'next/server'
import { getDb } from '../../../../lib/mongo'
import { comparePassword, signJwt } from '../../../../lib/auth'

export async function POST(req: Request) {
  const { email, password } = await req.json()
  if (!email || !password) return NextResponse.json({ message: 'email and password required' }, { status: 400 })

  const db = await getDb()
  const user = await db.collection('users').findOne<{ _id: any; email: string; passwordHash: string; role?: string }>({ email })
  if (!user) return NextResponse.json({ message: 'invalid credentials' }, { status: 401 })

  const valid = await comparePassword(password, user.passwordHash)
  if (!valid) return NextResponse.json({ message: 'invalid credentials' }, { status: 401 })

  // Update last login time
  await db.collection('users').updateOne(
    { _id: user._id },
    { $set: { lastLoginAt: new Date() } }
  )

  const token = signJwt({ sub: String(user._id), email, role: user.role || 'user' })
  const res = NextResponse.json({ ok: true })
  res.cookies.set('token', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 })
  return res
}


