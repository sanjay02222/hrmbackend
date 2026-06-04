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
exports.NoticesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const notice_entity_1 = require("./entities/notice.entity");
let NoticesService = class NoticesService {
    constructor(noticeRepository) {
        this.noticeRepository = noticeRepository;
    }
    async create(createNoticeDto) {
        const notice = this.noticeRepository.create(createNoticeDto);
        return this.noticeRepository.save(notice);
    }
    async findAll() {
        return this.noticeRepository.find({
            order: { priority: 'DESC', createdAt: 'DESC' },
        });
    }
    async findActive() {
        return this.noticeRepository.find({
            where: { isActive: true },
            order: { priority: 'DESC', createdAt: 'DESC' },
        });
    }
    async findByType(type) {
        return this.noticeRepository.find({
            where: { type, isActive: true },
            order: { priority: 'DESC', createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        return this.noticeRepository.findOne({ where: { id } });
    }
    async update(id, updateNoticeDto) {
        if (updateNoticeDto && typeof updateNoticeDto === 'object') {
            Object.keys(updateNoticeDto).forEach((key) => {
                if (typeof updateNoticeDto[key] === 'string') {
                    const val = updateNoticeDto[key].trim();
                    if (val.startsWith('data:image') || val.startsWith('blob:')) {
                        delete updateNoticeDto[key];
                    }
                }
            });
        }
        await this.noticeRepository.update(id, updateNoticeDto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.noticeRepository.delete(id);
    }
    async toggleActive(id) {
        const notice = await this.findOne(id);
        if (!notice) {
            throw new Error('Notice not found');
        }
        await this.noticeRepository.update(id, { isActive: !notice.isActive });
        return this.findOne(id);
    }
    async updatePhoto(id, photo) {
        await this.noticeRepository.update(id, { photo });
        return this.findOne(id);
    }
};
exports.NoticesService = NoticesService;
exports.NoticesService = NoticesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(notice_entity_1.Notice)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], NoticesService);
//# sourceMappingURL=notices.service.js.map