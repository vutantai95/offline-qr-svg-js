"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { createMatrix, toSvg } = require("./index.cjs");

test("Generates valid Version 3 matrix for 42-char EVM address", () => {
  const m = createMatrix("0x321aB75edeDc33670A886f48Bf0DB886b8fff7cB");
  assert.equal(m.version, 3);
  assert.equal(m.size, 29);
});

test("Generates valid Version 7 matrix for 142-char EIP-681 URI", () => {
  const uri = "ethereum:0x55d398326f99059fF775485246999027B3197955@56/transfer?address=0x321aB75edeDc33670A886f48Bf0DB886b8fff7cB&uint256=3000000000000000000";
  const m = createMatrix(uri);
  assert.equal(m.version, 7);
  assert.equal(m.size, 45);
});

test("Renders crisp standalone SVG markup", () => {
  const svg = toSvg("PayDesk Studio", { quiet: 2, fg: "#000", bg: "#fff" });
  assert.ok(svg.startsWith("<svg "));
  assert.ok(svg.includes('shape-rendering="crispEdges"'));
  assert.ok(svg.endsWith("</svg>"));
});
