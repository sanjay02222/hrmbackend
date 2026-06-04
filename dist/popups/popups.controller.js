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
exports.PopupsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const swagger_1 = require("@nestjs/swagger");
const popups_service_1 = require("./popups.service");
const update_popup_dto_1 = require("./dto/update-popup.dto");
const popup_entity_1 = require("./entities/popup.entity");
const save_profile_image_helper_1 = require("../upload/save-profile-image.helper");
let PopupsController = class PopupsController {
    constructor(popupsService) {
        this.popupsService = popupsService;
    }
    async getPopup() {
        return this.popupsService.getPopup();
    }
    async updatePopup(updateDto) {
        return this.popupsService.updatePopup(updateDto);
    }
    async updatePopupPhoto(files) {
        const file = (0, save_profile_image_helper_1.pickNoticeMultipartFile)(files || {});
        const existing = await this.popupsService.getPopup();
        const publicUrl = await (0, save_profile_image_helper_1.saveProfileImageFromUpload)(file, 'popups');
        if (existing && existing.imageUrl) {
            (0, save_profile_image_helper_1.removeStoredUpload)(existing.imageUrl);
        }
        await this.popupsService.updatePopup({ imageUrl: publicUrl });
        return {
            message: 'Photo updated successfully',
            photoUrl: publicUrl,
        };
    }
};
exports.PopupsController = PopupsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get popup settings' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: popup_entity_1.Popup }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PopupsController.prototype, "getPopup", null);
__decorate([
    (0, common_1.Patch)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update popup settings' }),
    (0, swagger_1.ApiResponse)({ status: 200, type: popup_entity_1.Popup }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_popup_dto_1.UpdatePopupDto]),
    __metadata("design:returntype", Promise)
], PopupsController.prototype, "updatePopup", null);
__decorate([
    (0, common_1.Patch)('photo'),
    (0, swagger_1.ApiOperation)({ summary: 'Update popup photo' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Photo updated successfully' }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                photo: { type: 'string', format: 'binary' },
            },
        },
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([{ name: 'photo', maxCount: 1 }], {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PopupsController.prototype, "updatePopupPhoto", null);
exports.PopupsController = PopupsController = __decorate([
    (0, swagger_1.ApiTags)('popups'),
    (0, common_1.Controller)('popups'),
    __metadata("design:paramtypes", [popups_service_1.PopupsService])
], PopupsController);
//# sourceMappingURL=popups.controller.js.map