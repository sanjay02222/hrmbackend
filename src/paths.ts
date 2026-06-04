import { join } from "path";

/**
 * App root = folder containing package.json and dist/ (parent of this file's dist/ folder).
 * On cPanel, process.cwd() is often not the app directory; __dirname is reliable.
 */
export const APP_ROOT = join(__dirname, "..");

export const UPLOADS_ROOT = join(APP_ROOT, "uploads");
