---
name: offline-qr-svg-js
description: Zero-dependency pure JavaScript ISO/IEC 18004 QR Code SVG generator (Versions 1-10, Byte Mode, GF(256) Reed-Solomon ECC-L) for Node.js (CJS/ESM) and browsers. Use whenever generating privacy-first offline SVG QR codes for payment links, EVM addresses, EIP-681, BIP-21, or EMVCo VietQR without external APIs.
---

# offline-qr-svg-js — Agent Skill

## When to use
Use this lightweight (~9 KB), zero-dependency library when you need crisp vector SVG QR codes (`shape-rendering="crispEdges"`) in Node.js or browser apps without calling external QR image APIs or installing native dependencies.

## Quick Commands

### CommonJS (Node.js)
```js
const { toSvg, createMatrix } = require("./index.cjs");
const svg = toSvg("0x321aB75edeDc33670A886f48Bf0DB886b8fff7cB", {
  quiet: 3,
  fg: "#0f172a",
  bg: "#ffffff",
});
```

### ES Module (Node.js)
```js
import { toSvg } from "./index.mjs";
const svg = toSvg("https://example.com");
```

### Browser (`<script>`)
```html
<script src="./qr.js"></script>
<script>
  document.getElementById("qr").innerHTML = OfflineQR.toSvg("Hello!");
</script>
```

## Verification
```bash
node --test test.cjs
```
