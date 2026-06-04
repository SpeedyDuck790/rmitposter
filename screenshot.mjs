import puppeteer from 'puppeteer';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = resolve(__dirname, 'rmit_chess_club_poster.html');

const browser = await puppeteer.launch();
const page = await browser.newPage();

await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
await page.goto(`file:///${filePath.replace(/\\/g, '/')}`);
await page.waitForNetworkIdle({ timeout: 5000 }).catch(() => {});

const poster = await page.$('.poster');
await poster.screenshot({
  path: resolve(__dirname, 'rmit_chess_club_poster.png'),
});

await browser.close();
console.log('Saved: rmit_chess_club_poster.png');
