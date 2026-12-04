import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const OfflineQR = require("./qr.js");

export const { createMatrix, toSvg } = OfflineQR;
export default OfflineQR;
