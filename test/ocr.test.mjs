import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parseMachineData, recognizeImage } from "../dist/ocr.js";

const expected = {
  serial_number: "DEMO-4821",
  model: "OP-42",
  manufacturer_year: "2025",
  electrical_consumption: "430 W, 230 V",
};

test("extracts fields from recognized nameplate text", () => {
  assert.deepEqual(parseMachineData("Serial: DEMO-4821\nModel: OP-42\nYear: 2025\n430 W / 230 V"), expected);
  assert.deepEqual(parseMachineData("Unreadable plate"), {});
});

test("reads the complete synthetic nameplate with local OCR", { timeout: 45_000 }, async () => {
  const image = fileURLToPath(new URL("../fixtures/nameplate.png", import.meta.url));
  assert.deepEqual(parseMachineData(await recognizeImage(image)), expected);
});
