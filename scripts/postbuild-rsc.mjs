import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");

function collectTxtFiles(dir, parts = []) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTxtFiles(fullPath, [...parts, entry.name]));
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      results.push({ fullPath, parts, filename: entry.name });
    }
  }
  return results;
}

function walkOutDirectory(dir) {
  let createdCount = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const fullPath = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      const payloadFiles = collectTxtFiles(fullPath);
      for (const file of payloadFiles) {
        const aliasName = [entry.name, ...file.parts, file.filename].join(".");
        const aliasPath = path.join(dir, aliasName);
        fs.copyFileSync(file.fullPath, aliasPath);
        createdCount += 1;
      }
    } else {
      createdCount += walkOutDirectory(fullPath);
    }
  }

  return createdCount;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error(`[postbuild-rsc] Output directory not found: ${OUT_DIR}`);
  process.exit(1);
}

const totalAliases = walkOutDirectory(OUT_DIR);
console.log(`[postbuild-rsc] Created ${totalAliases} flat RSC alias file(s) in out/`);
