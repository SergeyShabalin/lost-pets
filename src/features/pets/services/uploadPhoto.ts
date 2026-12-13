const MAX_SIDE = 1600

export const compress = async (file: File): Promise<Blob> => {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height)

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject()), 'image/jpeg', 0.8)
  )
}

export const uploadPhoto = async (file: File): Promise<string> => {
  const auth = await fetch('/api/uploads/auth')
  if (!auth.ok) throw new Error('Auth failed')
  const { token, expire, signature, publicKey } = await auth.json()

  const data = new FormData()
  data.set('file', await compress(file))
  data.set('fileName', 'pet.jpg')
  data.set('folder', '/pets')
  data.set('token', token)
  data.set('expire', String(expire))
  data.set('signature', signature)
  data.set('publicKey', publicKey)

  const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    body: data,
  })
  if (!response.ok) throw new Error('Upload failed')
  const { url } = await response.json()

  return `${url}?tr=w-800,q-75`
}
