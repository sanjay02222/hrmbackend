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
exports.GlobalSettingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const global_setting_entity_1 = require("./entities/global-setting.entity");
let GlobalSettingsService = class GlobalSettingsService {
    constructor(settingsRepository) {
        this.settingsRepository = settingsRepository;
    }
    async onApplicationBootstrap() {
        try {
            const count = await this.settingsRepository.count();
            if (count === 0) {
                const defaultSettings = this.settingsRepository.create({
                    checkInTime: '10:15',
                    checkOutTime: '17:15',
                    lateCountForSalaryCut: 4,
                    salaryCutDays: 1,
                    overtimeCountForBonus: 4,
                    overtimeBonusAmount: 100,
                    weekOffs: ['Saturday'],
                });
                await this.settingsRepository.save(defaultSettings);
                console.log('Global settings initialized with defaults');
            }
        }
        catch (error) {
            console.error('Failed to initialize global settings:', error.message);
        }
    }
    async getSettings() {
        const settings = await this.settingsRepository.findOne({
            where: { isActive: true },
            order: { createdAt: 'DESC' },
        });
        return settings;
    }
    async updateSettings(updateDto) {
        const currentSettings = await this.getSettings();
        if (currentSettings) {
            await this.settingsRepository.update(currentSettings.id, updateDto);
            return this.getSettings();
        }
        else {
            const newSettings = this.settingsRepository.create(updateDto);
            return this.settingsRepository.save(newSettings);
        }
    }
};
exports.GlobalSettingsService = GlobalSettingsService;
exports.GlobalSettingsService = GlobalSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(global_setting_entity_1.GlobalSetting)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], GlobalSettingsService);
//# sourceMappingURL=global-settings.service.js.map