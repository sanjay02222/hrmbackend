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
exports.LeaveRequestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_request_entity_1 = require("./entities/leave-request.entity");
let LeaveRequestsService = class LeaveRequestsService {
    constructor(leaveRequestRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
    }
    async create(createLeaveRequestDto) {
        const { employeeId, ...rest } = createLeaveRequestDto;
        const leaveRequest = this.leaveRequestRepository.create({
            ...rest,
            employee: { id: employeeId },
        });
        return this.leaveRequestRepository.save(leaveRequest);
    }
    async findAll() {
        return this.leaveRequestRepository.find({
            relations: ['employee'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByEmployee(employeeId) {
        return this.leaveRequestRepository.find({
            where: { employee: { id: employeeId } },
            relations: ['employee'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByStatus(status) {
        return this.leaveRequestRepository.find({
            where: { status },
            relations: ['employee'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        return this.leaveRequestRepository.findOne({
            where: { id },
            relations: ['employee'],
        });
    }
    async update(id, updateLeaveRequestDto) {
        await this.leaveRequestRepository.update(id, updateLeaveRequestDto);
        return this.findOne(id);
    }
    async approve(id, approvedBy, approvalRemarks) {
        await this.leaveRequestRepository.update(id, {
            status: leave_request_entity_1.LeaveRequestStatus.APPROVED,
            approvedBy,
            approvalRemarks,
            approvedAt: new Date(),
        });
        return this.findOne(id);
    }
    async reject(id, rejectionRemarks, approvedBy) {
        await this.leaveRequestRepository.update(id, {
            status: leave_request_entity_1.LeaveRequestStatus.REJECTED,
            rejectionRemarks,
            approvedBy,
            approvedAt: new Date(),
        });
        return this.findOne(id);
    }
    async remove(id) {
        await this.leaveRequestRepository.delete(id);
    }
    async getLeaveStats(employeeId) {
        const query = this.leaveRequestRepository
            .createQueryBuilder('leaveRequest')
            .leftJoinAndSelect('leaveRequest.employee', 'employee');
        if (employeeId) {
            query.andWhere('employee.id = :employeeId', { employeeId });
        }
        const leaveRequests = await query.getMany();
        const stats = {
            total: leaveRequests.length,
            pending: leaveRequests.filter(lr => lr.status === leave_request_entity_1.LeaveRequestStatus.PENDING).length,
            approved: leaveRequests.filter(lr => lr.status === leave_request_entity_1.LeaveRequestStatus.APPROVED).length,
            rejected: leaveRequests.filter(lr => lr.status === leave_request_entity_1.LeaveRequestStatus.REJECTED).length,
            byType: {
                sick: leaveRequests.filter(lr => lr.leaveType === leave_request_entity_1.LeaveType.SICK).length,
                casual: leaveRequests.filter(lr => lr.leaveType === leave_request_entity_1.LeaveType.CASUAL).length,
                annual: leaveRequests.filter(lr => lr.leaveType === leave_request_entity_1.LeaveType.ANNUAL).length,
                emergency: leaveRequests.filter(lr => lr.leaveType === leave_request_entity_1.LeaveType.EMERGENCY).length,
            },
        };
        return stats;
    }
};
exports.LeaveRequestsService = LeaveRequestsService;
exports.LeaveRequestsService = LeaveRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LeaveRequestsService);
//# sourceMappingURL=leave-requests.service.js.map