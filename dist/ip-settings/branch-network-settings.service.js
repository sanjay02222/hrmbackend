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
exports.BranchNetworkSettingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const branch_network_setting_entity_1 = require("./entities/branch-network-setting.entity");
let BranchNetworkSettingsService = class BranchNetworkSettingsService {
    constructor(branchNetworkRepository) {
        this.branchNetworkRepository = branchNetworkRepository;
    }
    async findAll() {
        return this.branchNetworkRepository.find();
    }
    async findByBranch(branch) {
        return this.branchNetworkRepository.findOne({ where: { branch: String(branch).trim() } });
    }
    async upsert(data) {
        const branch = String(data.branch).trim();
        const existing = await this.findByBranch(branch);
        if (existing) {
            existing.allowedIpAddress = String(data.allowedIpAddress).trim();
            existing.isActive = true;
            return this.branchNetworkRepository.save(existing);
        }
        const newSetting = this.branchNetworkRepository.create({
            branch,
            allowedIpAddress: String(data.allowedIpAddress).trim(),
            isActive: true,
        });
        return this.branchNetworkRepository.save(newSetting);
    }
    async removeByBranch(branch) {
        const setting = await this.findByBranch(branch);
        if (setting) {
            await this.branchNetworkRepository.delete(setting.id);
        }
    }
};
exports.BranchNetworkSettingsService = BranchNetworkSettingsService;
exports.BranchNetworkSettingsService = BranchNetworkSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(branch_network_setting_entity_1.BranchNetworkSetting)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], BranchNetworkSettingsService);
//# sourceMappingURL=branch-network-settings.service.js.map