import * as fs from "fs";
import * as path from "path";

const text = "Fry the noodle nest in hot oil until it shatters crisp, then ladle the steaming broth over it so it crackles and softens at the table, half crunch, half soup.";

if (text.length < 1 || text.length > 180) {
  throw new Error("entry text must be 1 to 180 characters");
}

for (const ch of text) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("entry text contains a control character");
  }
}

const envOut = process.env.MAKEFUN_OUTPUT_DIR;
const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
let outDir: string;
if (envOut && path.isAbsolute(envOut)) {
  outDir = envOut;
} else {
  outDir = path.join(botDir, "output");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
if (written !== text) {
  throw new Error("entry.txt read-back does not match the intended text");
}
process.stdout.write(text + String.fromCharCode(10));
