// Shared: pick a browser for Remotion. Set BROWSER_EXECUTABLE to force one.
// If Remotion's own headless Chrome cannot start, fall back to installed Google Chrome.
import fs from "node:fs";

export const MAC_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const WIN_CHROME_PATHS = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  process.env.LOCALAPPDATA ? `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe` : "",
].filter(Boolean);

export const browserFlag = () => {
  const forced = process.env.BROWSER_EXECUTABLE;
  if (forced) return forced;
  return null;
};

export const fallbackBrowser = () => {
  if (process.platform === "win32") {
    for (const p of WIN_CHROME_PATHS) {
      if (fs.existsSync(p)) return p;
    }
    return null;
  }
  return fs.existsSync(MAC_CHROME) ? MAC_CHROME : null;
};

