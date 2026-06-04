/**
 * BCCI ERP–style uploads (see bcci-erp-backend):
 * - site_settings/helpers/save-uploaded-file.helper.ts (uuid + disk write)
 * - utils/getImageUrl.ts (sharp: resize(800).jpeg({ quality: 80 }))
 *
 * Multer memory buffer → sharp → uploads/{subdir}/<uuid>.jpg
 */
import { BadRequestException } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import { v4 as uuidv4 } from "uuid";
import { UPLOADS_ROOT } from "../paths";
/** CommonJS export: default import compiles to `.default` and breaks at runtime. */
import sharp = require("sharp");

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export type ProfileUploadSubdir = "employees" | "admins" | "notices" | "popups";

export function removeStoredUpload(
  publicPath: string | null | undefined,
): void {
  if (!publicPath?.startsWith("/uploads/")) return;
  const rel = publicPath.replace(/^\/uploads\//, "");
  if (!rel || rel.includes("..")) return;
  const full = path.join(UPLOADS_ROOT, rel);
  const root = UPLOADS_ROOT;
  if (!full.startsWith(root)) return;
  try {
    if (fs.existsSync(full)) fs.unlinkSync(full);
  } catch {
    // ignore
  }
}

export async function saveProfileImageFromUpload(
  file: Express.Multer.File | undefined,
  subdir: ProfileUploadSubdir,
): Promise<string> {
  if (!file?.buffer?.length) {
    throw new BadRequestException(
      'No image file uploaded. Use multipart field "photo" (curl: omit Content-Type; use -F "photo=@/path/to/file.png").',
    );
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new BadRequestException("File exceeds 5MB limit");
  }

  const dir = path.join(UPLOADS_ROOT, subdir);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const filename = `${uuidv4()}.jpg`;
  const outPath = path.join(dir, filename);

  try {
    await sharp(file.buffer)
      .rotate()
      .resize(800)
      .jpeg({ quality: 80 })
      .toFile(outPath);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "invalid file";
    throw new BadRequestException(
      `Could not process image (${msg}). Send a valid image file; with curl do not set Content-Type manually.`,
    );
  }

  return `/uploads/${subdir}/${filename}`;
}

export function pickNoticeMultipartFile(
  files: { photo?: Express.Multer.File[]; file?: Express.Multer.File[] },
): Express.Multer.File | undefined {
  return files?.photo?.[0] || files?.file?.[0];
}
