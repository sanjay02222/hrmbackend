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
exports.BranchNetworkSettingsController = void 0;
const common_1 = require("@nestjs/common");
const branch_network_settings_service_1 = require("./branch-network-settings.service");
let BranchNetworkSettingsController = class BranchNetworkSettingsController {
    constructor(service) {
        this.service = service;
    }
    async get(branch) {
        if (branch) {
            return this.service.findByBranch(branch);
        }
        return this.service.findAll();
    }
    async getByBranch(branch) {
        return this.service.findByBranch(branch);
    }
    async upsert(data) {
        return this.service.upsert(data);
    }
    async remove(branch) {
        return this.service.removeByBranch(branch);
    }
};
exports.BranchNetworkSettingsController = BranchNetworkSettingsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('branch')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BranchNetworkSettingsController.prototype, "get", null);
__decorate([
    (0, common_1.Get)(':branch'),
    __param(0, (0, common_1.Param)('branch')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BranchNetworkSettingsController.prototype, "getByBranch", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BranchNetworkSettingsController.prototype, "upsert", null);
__decorate([
    (0, common_1.Delete)(':branch'),
    __param(0, (0, common_1.Param)('branch')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BranchNetworkSettingsController.prototype, "remove", null);
exports.BranchNetworkSettingsController = BranchNetworkSettingsController = __decorate([
    (0, common_1.Controller)('branch-network-settings'),
    __metadata("design:paramtypes", [branch_network_settings_service_1.BranchNetworkSettingsService])
], BranchNetworkSettingsController);
//# sourceMappingURL=branch-network-settings.controller.js.map