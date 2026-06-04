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
exports.IpSettingsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ip_settings_service_1 = require("./ip-settings.service");
const create_ip_setting_dto_1 = require("./dto/create-ip-setting.dto");
const update_ip_setting_dto_1 = require("./dto/update-ip-setting.dto");
const ip_setting_entity_1 = require("./entities/ip-setting.entity");
const jwt_cookie_guard_1 = require("../auth/guards/jwt-cookie.guard");
let IpSettingsController = class IpSettingsController {
    constructor(ipSettingsService) {
        this.ipSettingsService = ipSettingsService;
    }
    async findActivePublic() {
        return this.ipSettingsService.findActive();
    }
    async disableRestrictions() {
        const activeSetting = await this.ipSettingsService.findActive();
        if (activeSetting) {
            await this.ipSettingsService.update(activeSetting.id, { enabled: false });
            return { message: "IP restrictions disabled" };
        }
        return { message: "No active IP settings found" };
    }
    async create(createIpSettingDto) {
        return this.ipSettingsService.create(createIpSettingDto);
    }
    async findAll() {
        return this.ipSettingsService.findAll();
    }
    async findActive() {
        return this.ipSettingsService.findActive();
    }
    async getMyIp(req) {
        return { ip: this.ipSettingsService.getClientIp(req) };
    }
    async validateIp(req) {
        return this.ipSettingsService.validateIpAddress(req);
    }
    async toggleRestrictions(id) {
        return this.ipSettingsService.toggleRestrictions(id);
    }
    async addAllowedIp(id, ipAddress) {
        return this.ipSettingsService.addAllowedIp(id, ipAddress);
    }
    async removeAllowedIp(id, ipAddress) {
        return this.ipSettingsService.removeAllowedIp(id, ipAddress);
    }
    async findOne(id) {
        return this.ipSettingsService.findOne(id);
    }
    async update(id, updateIpSettingDto) {
        return this.ipSettingsService.update(id, updateIpSettingDto);
    }
    async remove(id) {
        return this.ipSettingsService.remove(id);
    }
};
exports.IpSettingsController = IpSettingsController;
__decorate([
    (0, common_1.Get)("public/active"),
    (0, swagger_1.ApiOperation)({ summary: "Get active IP settings (public)" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Active IP settings",
        type: ip_setting_entity_1.IpSetting,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "findActivePublic", null);
__decorate([
    (0, common_1.Post)("disable-restrictions"),
    (0, common_1.UseGuards)(jwt_cookie_guard_1.JwtCookieGuard),
    (0, swagger_1.ApiOperation)({ summary: "Disable IP restrictions" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "IP restrictions disabled" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "disableRestrictions", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create IP settings" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "IP settings created successfully",
        type: ip_setting_entity_1.IpSetting,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_ip_setting_dto_1.CreateIpSettingDto]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all IP settings" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all IP settings",
        type: [ip_setting_entity_1.IpSetting],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("active"),
    (0, swagger_1.ApiOperation)({ summary: "Get active IP settings" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Active IP settings",
        type: ip_setting_entity_1.IpSetting,
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)("my-ip"),
    (0, swagger_1.ApiOperation)({ summary: "Get client public IP" }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "getMyIp", null);
__decorate([
    (0, common_1.Post)("validate"),
    (0, swagger_1.ApiOperation)({ summary: "Validate IP address" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "IP validation result" }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "validateIp", null);
__decorate([
    (0, common_1.Post)(":id/toggle"),
    (0, swagger_1.ApiOperation)({ summary: "Toggle IP restrictions" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "IP restrictions toggled",
        type: ip_setting_entity_1.IpSetting,
    }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "toggleRestrictions", null);
__decorate([
    (0, common_1.Post)(":id/add-ip"),
    (0, swagger_1.ApiOperation)({ summary: "Add allowed IP address" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "IP address added",
        type: ip_setting_entity_1.IpSetting,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)("ipAddress")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "addAllowedIp", null);
__decorate([
    (0, common_1.Post)(":id/remove-ip"),
    (0, swagger_1.ApiOperation)({ summary: "Remove allowed IP address" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "IP address removed",
        type: ip_setting_entity_1.IpSetting,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)("ipAddress")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "removeAllowedIp", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get IP settings by ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "IP settings found",
        type: ip_setting_entity_1.IpSetting,
    }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update IP settings" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "IP settings updated",
        type: ip_setting_entity_1.IpSetting,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_ip_setting_dto_1.UpdateIpSettingDto]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete IP settings" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "IP settings deleted" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], IpSettingsController.prototype, "remove", null);
exports.IpSettingsController = IpSettingsController = __decorate([
    (0, swagger_1.ApiTags)("ip-settings"),
    (0, common_1.Controller)("ip-settings"),
    __metadata("design:paramtypes", [ip_settings_service_1.IpSettingsService])
], IpSettingsController);
//# sourceMappingURL=ip-settings.controller.js.map