import Browserbase from "@browserbasehq/sdk";
import { chromium } from "playwright-core";

export async function fetchPageText(url: string): Promise<string> {
  const apiKey = process.env.BROWSERBASE_API_KEY;
  const projectId = process.env.BROWSERBASE_PROJECT_ID;

  if (!apiKey || !projectId) {
    throw new Error("Missing BROWSERBASE_API_KEY or BROWSERBASE_PROJECT_ID in env.");
  }

  const bb = new Browserbase({ apiKey });

  const session = await bb.sessions.create({ projectId });

  const browser = await chromium.connectOverCDP(session.connectUrl);
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });

  const text = await page.evaluate(() => document.body?.innerText ?? "");

  await browser.close();
  return text.slice(0, 20_000);
}
