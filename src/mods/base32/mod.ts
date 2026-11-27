export namespace base32 {

  export const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"

  export function encode(data: Uint8Array): string {
    let text = ""

    let buffer = 0
    let remain = 0

    for (let i = 0; i < data.length; i++) {
      buffer = (buffer << 8) | data[i]

      for (remain += 8; remain >= 5; remain -= 5)
        text += alphabet[(buffer >> (remain - 5)) & 0x1f]

      continue
    }

    if (remain > 0)
      text += alphabet[(buffer << (5 - remain)) & 0x1f]

    return text.padEnd(Math.ceil(text.length / 8) * 8, "=")
  }

  export function decode(text: string): Uint8Array {
    const data = new Uint8Array(Math.ceil(text.length * 5 / 8))

    let buffer = 0
    let remain = 0

    let char = 0
    let byte = 0

    for (; char < text.length; char++) {
      const value = text[char]

      if (value === "=")
        break

      const index = alphabet.indexOf(value)

      if (index === -1)
        throw new Error()

      buffer = (buffer << 5) | index

      for (remain += 5; remain >= 8; remain -= 8)
        data[byte++] = (buffer >> (remain - 8)) & 0xff

      continue
    }

    for (; char < text.length; char++) {
      const value = text[char]

      if (value === "=")
        continue

      throw new Error()
    }

    return data.slice(0, byte)
  }

}