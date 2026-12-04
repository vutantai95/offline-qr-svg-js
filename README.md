# offline-qr-svg-js — Zero-Dependency Pure JS QR Code SVG Generator

Lightweight, **100% offline ISO/IEC 18004 QR Code SVG encoder** (Versions 1–10, Byte Mode, GF(256) Reed-Solomon ECC-L) that works identically in **Node.js (CJS & ESM)** and **modern browsers** with zero dependencies and zero external API calls.

## Why `offline-qr-svg-js`?
- **Zero Dependencies:** Single ~9 KB pure-JavaScript module.
- **100% Privacy-First:** Generate payment QRs (Crypto wallet addresses, EIP-681 URIs, Bitcoin BIP-21, EMVCo VietQR) entirely offline without leaking payloads to third-party QR image servers.
- **Crisp Vector Output:** Renders `shape-rendering="crispEdges"` SVG markup that scales cleanly for PDFs, print standees, and mobile screens.
- **Verified Scannable:** Tested against OpenCV `QRCodeDetector` across Versions 3, 4, 6, and 7.

## Quick Start

### Node.js (CommonJS)
```js
const { toSvg, createMatrix } = require("./index.cjs");

const svg = toSvg("0x321aB75edeDc33670A886f48Bf0DB886b8fff7cB", {
  quiet: 3,
  fg: "#0f172a",
  bg: "#ffffff",
});
```

### Node.js (ES Module)
```js
import { toSvg } from "./index.mjs";

const svg = toSvg("bitcoin:bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh?amount=0.0025");
```

### Browser (`<script>`)
```html
<script src="./qr.js"></script>
<script>
  document.getElementById("qr").innerHTML = OfflineQR.toSvg("Hello PayDesk!");
</script>
```

## Live Demos Built with `offline-qr-svg-js`
- **CryptoInvoice & PayLink:** Zero-fee global USDT/USDC/BNB/ETH/SOL/BTC freelance invoices & shareable read-only PayLinks.
- **VietBulk QR & VietBill Pro:** Instant offline EMVCo / Napas 247 VietQR invoicing and batch payment slips.

> Maintained by **PayDesk Studio** (`vutantai95/paydesk-tools`).
> Support development (0% fee): USDT / BNB (BEP20) `0x321aB75edeDc33670A886f48Bf0DB886b8fff7cB`.
