import puppeteer from "puppeteer";
import { writeFileSync } from "node:fs";
import { parse } from "json2csv";
import products from "../formatters/formatter-woolworths.js";
import cliProgress from "cli-progress";
import fs from "node:fs";
import path from "node:path";

const OUTPUT_DIR = path.resolve("./output");

// Create output folder if it doesn't exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const CONCURRENCY = 10;
const MAX_RETRIES = 2;

async function scrapePrice(browser, product, attempt = 1) {
  const { name, stockcode } = product;
  const url = `https://www.woolworths.co.nz/shop/productdetails?stockcode=${stockcode}`;
  const page = await browser.newPage();

  try {
    await page.setGeolocation({ latitude: -36.910992, longitude: 174.651608 });
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    );

    await page.goto(url, { waitUntil: "networkidle2" });
    await page.waitForSelector(`#product-${stockcode}-top-price`);

    const price = await page.$eval(`#product-${stockcode}-top-price`, (el) => {
      const dollars = el.querySelector("em")?.innerText.trim();
      const cents = el.querySelector("span")?.innerText.replace(/[^\d]/g, "").trim();
      if (!dollars || !cents) return null;
      return parseFloat(`${dollars}.${cents}`);
    });

    return { name, stockcode, price, url };

  } catch (err) {
    if (attempt < MAX_RETRIES) {
      return scrapePrice(browser, product, attempt + 1);
    }
    return { name, stockcode, price: null, url };
  } finally {
    await page.close();
  }
}

async function parallelMap(items, limit, asyncFn, progressBar) {
  const results = [];
  const executing = [];

  for (const item of items) {
    const p = Promise.resolve().then(() => asyncFn(item).then(res => {
      progressBar.increment(); // <- update progress bar
      return res;
    }));
    results.push(p);

    const e = p.then(() => executing.splice(executing.indexOf(e), 1));
    executing.push(e);

    if (executing.length >= limit) {
      await Promise.race(executing);
    }
  }

  return Promise.all(results);
}

async function run() {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/chromium-browser",
    headless: true,
  });

  console.log(`Starting scraping ${products.length} products with concurrency ${CONCURRENCY}...\n`);

  // Initialize CLI Progress Bar
  const progressBar = new cliProgress.SingleBar({
    format: 'Scraping |{bar}| {value}/{total} Products',
    barCompleteChar: '\u2588',
    barIncompleteChar: '\u2591',
    hideCursor: true
  });

  progressBar.start(products.length, 0);

  const results = await parallelMap(products, CONCURRENCY, product => scrapePrice(browser, product, 1), progressBar);

  progressBar.stop();
  await browser.close();

  const fields = ["name", "stockcode", "price", "url"];
  const csv = parse(results, { fields });
  const filename = path.join(OUTPUT_DIR, `woolworths_prices.csv`);
  writeFileSync(filename, csv);

  console.log(`\nCSV file written to ${filename} ✅`);
}

run();
