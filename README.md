# Base32

Base32 (RFC 4648) for the web

```bash
npm i @hazae41/base32
```

[**NPM 📦**](https://www.npmjs.com/package/@hazae41/base32)

## Features

### Current features
- 100% TypeScript and ESM
- No external dependency

## Usage

```tsx
import { base32 } from "@hazae41/base32" 

const text = base32.encode(Uint8Array.fromHex("deadbeef"))

console.log(text) // MRSWCZDCMVSWM===

const data = base32.decode(text)
```