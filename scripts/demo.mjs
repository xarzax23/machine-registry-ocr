import { fileURLToPath } from "node:url";
import { parseMachineData, recognizeImage } from "../dist/ocr.js";

const fixture = fileURLToPath(new URL("../fixtures/nameplate.png", import.meta.url));
const proposal = parseMachineData(await recognizeImage(fixture));
console.log(JSON.stringify({ state: "awaiting_review", proposedAssetFields: proposal }, null, 2));
