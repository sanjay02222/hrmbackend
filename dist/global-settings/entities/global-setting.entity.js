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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalSetting = void 0;
const typeorm_1 = require("typeorm");
const uuid_1 = require("uuid");
let GlobalSetting = class GlobalSetting {
    generateId() {
        if (!this.id) {
            this.id = (0, uuid_1.v4)();
        }
    }
};
exports.GlobalSetting = GlobalSetting;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ type: 'varchar', length: 36 }),
    __metadata("design:type", String)
], GlobalSetting.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GlobalSetting.prototype, "generateId", null);
__decorate([
    (0, typeorm_1.Column)({ default: '10:15' }),
    __metadata("design:type", String)
], GlobalSetting.prototype, "checkInTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: '17:15' }),
    __metadata("design:type", String)
], GlobalSetting.prototype, "checkOutTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 4 }),
    __metadata("design:type", Number)
], GlobalSetting.prototype, "lateCountForSalaryCut", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 1 }),
    __metadata("design:type", Number)
], GlobalSetting.prototype, "salaryCutDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 4 }),
    __metadata("design:type", Number)
], GlobalSetting.prototype, "overtimeCountForBonus", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 100 }),
    __metadata("design:type", Number)
], GlobalSetting.prototype, "overtimeBonusAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], GlobalSetting.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'simple-array', default: 'Saturday' }),
    __metadata("design:type", Array)
], GlobalSetting.prototype, "weekOffs", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], GlobalSetting.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], GlobalSetting.prototype, "updatedAt", void 0);
exports.GlobalSetting = GlobalSetting = __decorate([
    (0, typeorm_1.Entity)('global_settings')
], GlobalSetting);
//# sourceMappingURL=global-setting.entity.js.map