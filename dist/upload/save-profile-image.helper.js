"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeStoredUpload = removeStoredUpload;
exports.saveProfileImageFromUpload = saveProfileImageFromUpload;
exports.pickNoticeMultipartFile = pickNoticeMultipartFile;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const path = require("path");
const uuid_1 = require("uuid");
const paths_1 = require("../paths");
const sharp = require("sharp");
const MAX_FILE_SIZE = 5 * 1024 * 1024;
function removeStoredUpload(publicPath) {
    if (!publicPath?.startsWith("/uploads/"))
        return;
    const rel = publicPath.replace(/^\/uploads\//, "");
    if (!rel || rel.includes(".."))
        return;
    const full = path.join(paths_1.UPLOADS_ROOT, rel);
    const root = paths_1.UPLOADS_ROOT;
    if (!full.startsWith(root))
        return;
    try {
        if (fs.existsSync(full))
            fs.unlinkSync(full);
    }
    catch {
    }
}
async function saveProfileImageFromUpload(file, subdir) {
    if (!file?.buffer?.length) {
        throw new common_1.BadRequestException('No image file uploaded. Use multipart field "photo" (curl: omit Content-Type; use -F "photo=@/path/to/file.png").');
    }
    if (file.size > MAX_FILE_SIZE) {
        throw new common_1.BadRequestException("File exceeds 5MB limit");
    }
    const dir = path.join(paths_1.UPLOADS_ROOT, subdir);
    if (!fs.existsSync(dir))
        fs.mkdirSync(dir, { recursive: true });
    const filename = `${(0, uuid_1.v4)()}.jpg`;
    const outPath = path.join(dir, filename);
    try {
        await sharp(file.buffer)
            .rotate()
            .resize(800)
            .jpeg({ quality: 80 })
            .toFile(outPath);
    }
    catch (err) {
        const msg = err instanceof Error ? err.message : "invalid file";
        throw new common_1.BadRequestException(`Could not process image (${msg}). Send a valid image file; with curl do not set Content-Type manually.`);
    }
    return `/uploads/${subdir}/${filename}`;
}
function pickNoticeMultipartFile(files) {
    return files?.photo?.[0] || files?.file?.[0];
}
//# sourceMappingURL=save-profile-image.helper.js.map