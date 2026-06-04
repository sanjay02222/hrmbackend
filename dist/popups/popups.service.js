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
exports.PopupsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const popup_entity_1 = require("./entities/popup.entity");
let PopupsService = class PopupsService {
    constructor(popupRepository) {
        this.popupRepository = popupRepository;
    }
    async onApplicationBootstrap() {
        try {
            const count = await this.popupRepository.count();
            if (count === 0) {
                const defaultPopup = this.popupRepository.create({
                    status: false,
                    title: 'Announcement',
                    type: 'mixed',
                    textContent: 'Welcome to Global Eye!',
                });
                await this.popupRepository.save(defaultPopup);
                console.log('Default popup initialized');
            }
        }
        catch (error) {
            console.error('Failed to initialize popup settings:', error.message);
        }
    }
    async getPopup() {
        try {
            const popups = await this.popupRepository.find({
                take: 1,
                order: { createdAt: 'DESC' }
            });
            return popups.length > 0 ? popups[0] : null;
        }
        catch (error) {
            console.error('Error in getPopup:', error);
            return null;
        }
    }
    async updatePopup(updateDto) {
        try {
            const data = {
                status: updateDto.status,
                title: updateDto.title,
                type: updateDto.type,
                textContent: updateDto.textContent || updateDto.text_content,
                imageUrl: updateDto.imageUrl || updateDto.image_url,
            };
            Object.keys(data).forEach(key => data[key] === undefined && delete data[key]);
            const currentPopup = await this.getPopup();
            if (currentPopup) {
                await this.popupRepository.update(currentPopup.id, data);
                return this.getPopup();
            }
            else {
                const newPopup = this.popupRepository.create(data);
                return this.popupRepository.save(newPopup);
            }
        }
        catch (error) {
            console.error('Error in updatePopup:', error);
            throw error;
        }
    }
};
exports.PopupsService = PopupsService;
exports.PopupsService = PopupsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(popup_entity_1.Popup)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PopupsService);
//# sourceMappingURL=popups.service.js.map