"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const auth_service_1 = require("./auth.service");
const login_dto_1 = require("./dto/login.dto");
const change_password_dto_1 = require("./dto/change-password.dto");
const jwt_cookie_guard_1 = require("./guards/jwt-cookie.guard");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const swagger_2 = require("@nestjs/swagger");
const save_profile_image_helper_1 = require("../upload/save-profile-image.helper");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async adminLogin(loginDto, response) {
        const user = await this.authService.validateAdmin(loginDto.username, loginDto.password);
        if (!user) {
            throw new common_1.UnauthorizedException("Invalid admin credentials");
        }
        const result = await this.authService.login(user);
        response.cookie("access_token", result.access_token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        });
        return result;
    }
    async superAdminLogin(loginDto, response) {
        const user = await this.authService.validateSuperAdmin(loginDto.username, loginDto.password);
        if (!user) {
            throw new common_1.UnauthorizedException("Invalid super admin credentials");
        }
        const result = await this.authService.login(user);
        response.cookie("access_token", result.access_token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        });
        return result;
    }
    async employeeLogin(loginDto, response) {
        const user = await this.authService.validateEmployee(loginDto.username, loginDto.password);
        if (!user) {
            throw new common_1.UnauthorizedException("Invalid employee credentials");
        }
        const result = await this.authService.login(user);
        response.cookie("access_token", result.access_token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        });
        return result;
    }
    async validateToken(token) {
        const result = await this.authService.validateToken(token);
        return { valid: !!result, user: result };
    }
    async logout(response) {
        response.clearCookie("access_token", {
            path: "/",
        });
        return { message: "Logout successful" };
    }
    async debugToken(request) {
        return {
            headers: request.headers,
            cookies: request.cookies,
            authorization: request.headers?.authorization,
            user: request.user,
        };
    }
    async changePassword(changePasswordDto) {
        if (!changePasswordDto.employeeId) {
            throw new Error("Employee ID is required");
        }
        try {
            await this.authService.changePassword(changePasswordDto.employeeId, changePasswordDto.currentPassword, changePasswordDto.newPassword);
            return { message: "Password changed successfully" };
        }
        catch (error) {
            throw new Error(error.message || "Failed to change password");
        }
    }
    async changeAdminPassword(changePasswordDto) {
        try {
            await this.authService.changeAdminPassword(changePasswordDto.employeeId || "admin-env", changePasswordDto.currentPassword, changePasswordDto.newPassword);
            return { message: "Admin password changed successfully" };
        }
        catch (error) {
            throw new Error(error.message || "Failed to change admin password");
        }
    }
    async findAllAdmins() {
        return this.authService.findAllAdmins();
    }
    async createAdmin(adminData) {
        return this.authService.createAdmin(adminData);
    }
    async updateAdmin(id, updates) {
        return this.authService.updateAdmin(id, updates);
    }
    async resetAdminPassword(id, password) {
        return this.authService.updateAdminPasswordManual(id, password);
    }
    async updateAdminPhoto(id, file) {
        const prior = await this.authService.getAdminRecordForPhoto(id);
        const publicUrl = await (0, save_profile_image_helper_1.saveProfileImageFromUpload)(file, "admins");
        (0, save_profile_image_helper_1.removeStoredUpload)(prior.photo);
        await this.authService.updateAdminPhoto(id, publicUrl);
        return {
            message: "Photo updated successfully",
            photoUrl: publicUrl,
        };
    }
    async deleteAdminBySuperAdmin(id, req) {
        return this.authService.deleteAdminBySuperAdmin(req?.user, id);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)("admin-login"),
    (0, swagger_1.ApiOperation)({ summary: "Admin login" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Login successful" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    (0, swagger_1.ApiBody)({ type: login_dto_1.LoginDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "adminLogin", null);
__decorate([
    (0, common_1.Post)("superadmin-login"),
    (0, swagger_1.ApiOperation)({ summary: "Super admin login" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Login successful" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    (0, swagger_1.ApiBody)({ type: login_dto_1.LoginDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "superAdminLogin", null);
__decorate([
    (0, common_1.Post)("employee-login"),
    (0, swagger_1.ApiOperation)({ summary: "Employee login" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Login successful" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    (0, swagger_1.ApiBody)({ type: login_dto_1.LoginDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "employeeLogin", null);
__decorate([
    (0, common_1.Post)("validate"),
    (0, swagger_1.ApiOperation)({ summary: "Validate JWT token" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Token is valid" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Token is invalid" }),
    __param(0, (0, common_1.Body)("token")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "validateToken", null);
__decorate([
    (0, common_1.Post)("logout"),
    (0, swagger_1.ApiOperation)({ summary: "Logout user" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Logout successful" }),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Post)("debug-token"),
    (0, swagger_1.ApiOperation)({ summary: "Debug token extraction" }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "debugToken", null);
__decorate([
    (0, common_1.Post)("change-password"),
    (0, swagger_1.ApiOperation)({ summary: "Change employee password" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Password changed successfully" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid password or user not found" }),
    (0, swagger_1.ApiBody)({ type: change_password_dto_1.ChangePasswordDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [change_password_dto_1.ChangePasswordDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
__decorate([
    (0, common_1.Post)("change-admin-password"),
    (0, swagger_1.ApiOperation)({ summary: "Change admin password" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Password changed successfully" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid password or admin not found" }),
    (0, swagger_1.ApiBody)({ type: change_password_dto_1.ChangePasswordDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [change_password_dto_1.ChangePasswordDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changeAdminPassword", null);
__decorate([
    (0, common_1.Get)("admins"),
    (0, swagger_1.ApiOperation)({ summary: "Get all admins" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "findAllAdmins", null);
__decorate([
    (0, common_1.Post)("admins"),
    (0, swagger_1.ApiOperation)({ summary: "Create admin" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "createAdmin", null);
__decorate([
    (0, common_1.Patch)("admins/:id"),
    (0, swagger_1.ApiOperation)({ summary: "Update admin" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateAdmin", null);
__decorate([
    (0, common_1.Post)("admins/:id/reset-password"),
    (0, swagger_1.ApiOperation)({ summary: "Reset admin password" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)("password")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetAdminPassword", null);
__decorate([
    (0, common_1.Patch)("admins/:id/photo"),
    (0, swagger_1.ApiOperation)({ summary: "Update admin photo" }),
    (0, swagger_2.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Photo updated successfully" }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: "object",
            properties: {
                photo: {
                    type: "string",
                    format: "binary",
                },
            },
        },
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("photo", {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateAdminPhoto", null);
__decorate([
    (0, common_1.Delete)("admins/:id"),
    (0, common_1.UseGuards)(jwt_cookie_guard_1.JwtCookieGuard),
    (0, swagger_1.ApiOperation)({ summary: "Delete admin account (Super Admin only)" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Admin deleted successfully" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "deleteAdminBySuperAdmin", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)("auth"),
    (0, common_1.Controller)("auth"),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map