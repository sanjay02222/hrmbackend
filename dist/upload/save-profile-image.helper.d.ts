export type ProfileUploadSubdir = "employees" | "admins" | "notices" | "popups";
export declare function removeStoredUpload(publicPath: string | null | undefined): void;
export declare function saveProfileImageFromUpload(file: Express.Multer.File | undefined, subdir: ProfileUploadSubdir): Promise<string>;
export declare function pickNoticeMultipartFile(files: {
    photo?: Express.Multer.File[];
    file?: Express.Multer.File[];
}): Express.Multer.File | undefined;
