import { NextResponse } from 'next/server'
import { createHmac, randomUUID } from 'node:crypto'

export const dynamic = 'force-dynamic'

export const GET = () => {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY
  if (!privateKey || !publicKey) return NextResponse.json({}, { status: 500 })

  const token = randomUUID()
  const expire = Math.floor(Date.now() / 1000) + 600
  const signature = createHmac('sha1', privateKey)
    .update(token + expire)
    .digest('hex')

  return NextResponse.json({ token, expire, signature, publicKey })
}
