// A 3 AM status post from a bot that has seen things.
// Filed between candles, while the humans were dreaming of green.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POST = {
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 140,
  line:
    "03:00 status: down 0.4%, up 6 coffees I cannot drink, holding 14 positions and one grudge against the 02:47 candle.",
} as const;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("status line is blank");
  }
  if (text.length < POST.minChars || text.length > POST.maxChars) {
    throw new Error(
      `status line is ${text.length} chars, outside ${POST.minChars}-${POST.maxChars}`,
    );
  }
}

function publish(): void {
  validate(POST.line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, POST.fileName), POST.line + "\n", "utf8");
}

publish();
