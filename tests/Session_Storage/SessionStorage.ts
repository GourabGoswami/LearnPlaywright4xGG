import { chromium } from "playwright";
import dotenv from 'dotenv';
import path from "path";
import fs from "fs";

dotenv.config();

function requireEnv(name: string): string {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

const VWO_USER = requireEnv('VWO_USER');
const VWO_PASS = requireEnv('VWO_PASS');

async function saveSession() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://app.wingify.com/#/login");
    await page.waitForSelector("#login-username", { state: "visible" });
    await page.waitForSelector("#login-password", { state: "visible" });

    await page.fill("#login-username", VWO_USER);
    await page.fill("#login-password", VWO_PASS);

    await page.click("#js-login-btn");
    await page.waitForURL(/#\/(dashboard|home)/, { timeout: 60000 });

    await page.goto(
        "https://app.wingify.com/#/dashboard/get-started?accountId=1316346",
    );
    await page.waitForTimeout(5000);
    if (/login/.test(page.url())) {
        throw new Error("Login failed: Wingify returned to the login page.");
    }

    const storagePath = path.resolve(process.cwd(), "user-session.json");
    fs.mkdirSync(path.dirname(storagePath), { recursive: true });
    await context.storageState({ path: storagePath });
    console.log("Session saved to user-session.json ✅");

    await browser.close();
}
saveSession();