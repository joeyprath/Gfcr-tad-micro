import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const apiDir = path.resolve("src/app/api");
const stashDir = path.resolve(".api_stash_for_export");

if (fs.existsSync(apiDir)) {
  fs.renameSync(apiDir, stashDir);
}

try {
  execSync("STATIC_EXPORT=1 npx next build", { stdio: "inherit" });
} finally {
  if (fs.existsSync(stashDir)) {
    fs.renameSync(stashDir, apiDir);
  }
}
