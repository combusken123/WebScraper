#!/usr/bin/env node
import { spawn } from "child_process";
import path from "node:path";
import fs from "node:fs";

// ---------- CONFIG ----------
const OUTPUT_DIR = path.resolve("./output");

// Make sure output folder exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// ---------- HELPER TO RUN OTHER SCRIPTS ----------
function runScript(scriptPath, args = []) {
  return new Promise((resolve, reject) => {
    const proc = spawn("node", [scriptPath, ...args], { stdio: "inherit" });
    proc.on("close", code => {
      if (code === 0) resolve();
      else reject(new Error(`${scriptPath} exited with code ${code}`));
    });
  });
}

// ---------- CLI INPUT ----------
const userStores = process.argv.slice(2); 
// example usage: node main.js Botany "Lincoln Road"
// if empty, default store
const stores = userStores.length ? userStores : ["Botany"];

console.log(`🏬 Stores selected for Pak'nSave: ${stores.join(", ")}`);
console.log("🟢 Running scrapers...\n");

// ---------- PATHS TO SCRAPERS ----------
const scripts = [
  path.resolve("./main/freshchoice.js"),
  path.resolve("./main/paknsave.js"),
  path.resolve("./main/woolworths.js"),
];

// ---------- SEQUENTIAL RUN ----------
async function runSequential() {
  for (const script of scripts) {
    if (script.includes("paknsave.js")) {
      // Pass store arguments to paknsave
      await runScript(script, stores);
    } else {
      await runScript(script);
    }
  }
}

// ---------- PARALLEL RUN (optional) ----------
async function runParallel() {
  const promises = scripts.map(script =>
    script.includes("paknsave.js")
      ? runScript(script, stores)
      : runScript(script)
  );
  await Promise.all(promises);
}

// ---------- EXECUTE ----------
(async () => {
  try {
    // Sequential run is safer for progress bars
    await runSequential();

    // If you want parallel run instead, uncomment below
    // await runParallel();

    console.log("\n✅ All scrapers completed!");
  } catch (err) {
    console.error("❌ Error running scrapers:", err.message);
  }
})();
