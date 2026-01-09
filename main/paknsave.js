import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import { writeFileSync } from "node:fs";
import { parse } from "json2csv";
import cliProgress from "cli-progress";
import products from "../formatters/formatter-paknsave.js";

puppeteer.use(StealthPlugin());

const WAIT_MIN = 1000;
const WAIT_MAX = 3000;

function wait(min = WAIT_MIN, max = WAIT_MAX) {
  return new Promise((res) =>
    setTimeout(res, min + Math.random() * (max - min))
  );
}

/* ---------------- CLI STORES ---------------- */
const RAW_STORES = process.argv.slice(2);
if (RAW_STORES.length === 0) {
  console.error("❌ Please provide at least one store location");
  console.error('Example: node paknsave.js Botany "Lincoln Road"');
  process.exit(1);
}

const STORES = RAW_STORES.map((s) =>
  s.startsWith("PAK'nSAVE") ? s : `PAK'nSAVE ${s}`
);

console.log("🏬 Stores selected:", STORES.join(", "));

/* ---------------- STORE SELECTION ---------------- */
async function setStoreLocation(page, storeName) {
  console.log(`📍 Setting store: ${storeName}`);

  await page.goto("https://www.paknsave.co.nz", { waitUntil: "networkidle2" });

  await page.waitForSelector("span._10e5eu840", { timeout: 20000 });

  // Open store selector
  await page.evaluate(() => {
    const trigger = [...document.querySelectorAll("span._10e5eu840")].find(
      (el) => el.innerText.includes("PAK'nSAVE")
    );
    trigger?.click();
  });

  await page.waitForSelector(
    'p[data-testid="delivery-choose-location-store-name"]',
    { timeout: 20000 }
  );

  const success = await page.evaluate((storeName) => {
    const stores = document.querySelectorAll(
      'p[data-testid="delivery-choose-location-store-name"]'
    );

    for (const store of stores) {
      if (store.textContent.trim() === storeName) {
        const card = store.closest(
          '[data-testid="delivery-choose-location-store"]'
        );
        const btn = card?.querySelector(
          'button[data-testid="delivery-choose-location-store-select-store"]'
        );
        btn?.click();
        return true;
      }
    }
    return false;
  }, storeName);

  if (!success) throw new Error(`❌ Failed to select store: ${storeName}`);

  await page.waitForNavigation({ waitUntil: "networkidle2" }).catch(() => {});
  await wait(3000, 4000);

  console.log(`✅ Store set to ${storeName}`);
}

/* ---------------- PRODUCT SCRAPER ---------------- */
async function scrapeProduct(page, product) {
  const { name, url } = product;
  const stockcode = url.match(/\/product\/([^/]+)$/)?.[1] ?? "unknown";

  try {
    await page.goto(url, { waitUntil: "networkidle2" });
    await wait();
    await page.evaluate(() => window.scrollBy(0, 300));
    await wait(800, 1500);

    await page.waitForSelector('[data-testid="price-dollars"]', {
      timeout: 15000,
    });

    const price = await page.evaluate(() => {
      const d = document.querySelector(
        'p[data-testid="price-dollars"]'
      )?.innerText;
      const c = document.querySelector(
        'p[data-testid="price-cents"]'
      )?.innerText;
      if (!d || !c) return null;
      return parseFloat(`${d}.${c}`);
    });

    return { name, stockcode, price, url };
  } catch (err) {
    return { name, stockcode, price: null, url, error: err.message };
  }
}

const multibar = new cliProgress.MultiBar(
  {
    clearOnComplete: false,
    barCompleteChar: '\u2588',
    barIncompleteChar: '\u2591',
    hideCursor: true,
    format: "{store} |{bar}| {value}/{total}",
  },
  cliProgress.Presets.shades_classic
);

/* ---------------- STORE WORKER ---------------- */
async function scrapeStore(browser, storeName) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width: 1366, height: 768 });

  await setStoreLocation(page, storeName);

  console.log(`🛒 Scraping ${products.length} products for ${storeName}...`);
  const bar = multibar.create(products.length, 0, { store: storeName });

  const results = [];
  for (const product of products) {
    const res = await scrapeProduct(page, product);
    results.push(res);
    bar.increment();
    await wait();
  }

  bar.stop();
  await context.close();

  // Clean filename
  const safeName = storeName.replace(/[^a-z0-9]/gi, "_");
  const csv = parse(results, { fields: ["name", "stockcode", "price", "url"] });
  const filename = `./output/paknsave_prices_${safeName}.csv`;
  writeFileSync(filename, csv);
  console.log(`✅ CSV written: ${filename}\n`);
}

/* ---------------- MAIN ---------------- */
async function run() {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: "/usr/bin/chromium-browser",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
    ],
  });

  // Run all stores in parallel
  await Promise.all(
    STORES.map((store) =>
      scrapeStore(browser, store).catch((err) =>
        console.error(`❌ Error scraping store ${store}: ${err.message}`)
      )
    )
  );

  multibar.stop();

  await browser.close();
  console.log("🏁 All stores done!");
}

run();
