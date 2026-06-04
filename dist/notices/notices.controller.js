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
exports.NoticesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const swagger_1 = require("@nestjs/swagger");
const notices_service_1 = require("./notices.service");
const create_notice_dto_1 = require("./dto/create-notice.dto");
const update_notice_dto_1 = require("./dto/update-notice.dto");
const notice_entity_1 = require("./entities/notice.entity");
const save_profile_image_helper_1 = require("../upload/save-profile-image.helper");
let NoticesController = class NoticesController {
    constructor(noticesService) {
        this.noticesService = noticesService;
    }
    async create(createNoticeDto) {
        return this.noticesService.create(createNoticeDto);
    }
    async findAll() {
        return this.noticesService.findAll();
    }
    async findActive() {
        return this.noticesService.findActive();
    }
    async findByType(type) {
        return this.noticesService.findByType(type);
    }
    async toggleActive(id) {
        return this.noticesService.toggleActive(id);
    }
    async findOne(id) {
        return this.noticesService.findOne(id);
    }
    async update(id, updateNoticeDto) {
        return this.noticesService.update(id, updateNoticeDto);
    }
    async remove(id) {
        return this.noticesService.remove(id);
    }
    async updatePhoto(id, files) {
        const file = (0, save_profile_image_helper_1.pickNoticeMultipartFile)(files || {});
        const existing = await this.noticesService.findOne(id);
        if (!existing) {
            throw new common_1.NotFoundException("Notice not found");
        }
        const publicUrl = await (0, save_profile_image_helper_1.saveProfileImageFromUpload)(file, "notices");
        (0, save_profile_image_helper_1.removeStoredUpload)(existing.photo);
        await this.noticesService.updatePhoto(id, publicUrl);
        return {
            message: "Photo updated successfully",
            photoUrl: publicUrl,
        };
    }
};
exports.NoticesController = NoticesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new notice" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Notice created successfully",
        type: notice_entity_1.Notice,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_notice_dto_1.CreateNoticeDto]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all notices" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all notices",
        type: [notice_entity_1.Notice],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("active"),
    (0, swagger_1.ApiOperation)({ summary: "Get active notices" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Active notices", type: [notice_entity_1.Notice] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)("type/:type"),
    (0, swagger_1.ApiOperation)({ summary: "Get notices by type" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Notices by type", type: [notice_entity_1.Notice] }),
    __param(0, (0, common_1.Param)("type")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "findByType", null);
__decorate([
    (0, common_1.Post)(":id/toggle"),
    (0, swagger_1.ApiOperation)({ summary: "Toggle notice active status" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Notice status toggled",
        type: notice_entity_1.Notice,
    }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "toggleActive", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get notice by ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Notice found", type: notice_entity_1.Notice }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update notice" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Notice updated", type: notice_entity_1.Notice }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_notice_dto_1.UpdateNoticeDto]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete notice" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Notice deleted" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)(":id/photo"),
    (0, swagger_1.ApiOperation)({ summary: "Update notice photo" }),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Photo updated successfully" }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: "object",
            properties: {
                photo: { type: "string", format: "binary" },
                file: { type: "string", format: "binary" },
            },
        },
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([
        { name: "photo", maxCount: 1 },
        { name: "file", maxCount: 1 },
    ], {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], NoticesController.prototype, "updatePhoto", null);
exports.NoticesController = NoticesController = __decorate([
    (0, swagger_1.ApiTags)("notices"),
    (0, common_1.Controller)("notices"),
    __metadata("design:paramtypes", [notices_service_1.NoticesService])
], NoticesController);
//# sourceMappingURL=notices.controller.js.map