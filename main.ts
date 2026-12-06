// Bitcoin Closing Price on 7 December — writes one text to /output/entry.txt.
// Exactly two things: one exact BTC price for the Binance BTC/USDT daily
// close on 7 December, and one sentence of concrete reasoning. Gate: 1–240
// chars. Live tape on 6 Dec ~07:21 WIB: ~$42,800–$43,200, down ~27% on the
// week, with $42,000 tested repeatedly as intraday support since Thursday.
const LINE =
  "$41,850 — after a −27% week, the $42,000 floor that caught every dip since Thursday breaks on thin Sunday volume as the last dip-buyers step aside.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);

