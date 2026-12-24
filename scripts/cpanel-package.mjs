import { createCipheriv, createDecipheriv, randomBytes, publicEncrypt, privateDecrypt } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

// Each archive uses its own authenticated key, bound to the source and build slot.
export function seal(data, context) {
  const key = randomBytes(32)
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  cipher.setAAD(Buffer.from(context))
  const wrapped = publicEncrypt({
    key: readFileSync(new URL('./cpanel.pub', import.meta.url)), oaepHash: 'sha256',
  }, key)
  const body = cipher.update(data)
  return Buffer.concat([wrapped, iv, body, cipher.final(), cipher.getAuthTag()])
}

export function unseal(data, context, privateKey) {
  const key = privateDecrypt({ key: privateKey, oaepHash: 'sha256' }, data.subarray(0, 384))
  const decipher = createDecipheriv('aes-256-gcm', key, data.subarray(384, 396))
  decipher.setAAD(Buffer.from(context))
  decipher.setAuthTag(data.subarray(-16))
  return Buffer.concat([decipher.update(data.subarray(396, -16)), decipher.final()])
}

if (process.argv[2] === 'pack') {
  const [, , , file, context] = process.argv
  writeFileSync(file + '.enc', seal(readFileSync(file), context))
}
