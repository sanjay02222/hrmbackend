"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IpSettingsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const ip_settings_service_1 = require("./ip-settings.service");
const ip_settings_controller_1 = require("./ip-settings.controller");
const ip_setting_entity_1 = require("./entities/ip-setting.entity");
const branch_network_setting_entity_1 = require("./entities/branch-network-setting.entity");
const branch_network_settings_service_1 = require("./branch-network-settings.service");
const branch_network_settings_controller_1 = require("./branch-network-settings.controller");
let IpSettingsModule = class IpSettingsModule {
};
exports.IpSettingsModule = IpSettingsModule;
exports.IpSettingsModule = IpSettingsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([ip_setting_entity_1.IpSetting, branch_network_setting_entity_1.BranchNetworkSetting])],
        controllers: [ip_settings_controller_1.IpSettingsController, branch_network_settings_controller_1.BranchNetworkSettingsController],
        providers: [ip_settings_service_1.IpSettingsService, branch_network_settings_service_1.BranchNetworkSettingsService],
        exports: [ip_settings_service_1.IpSettingsService, branch_network_settings_service_1.BranchNetworkSettingsService],
    })
], IpSettingsModule);
//# sourceMappingURL=ip-settings.module.js.map