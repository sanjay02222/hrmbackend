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
exports.LeaveRequestsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const leave_requests_service_1 = require("./leave-requests.service");
const create_leave_request_dto_1 = require("./dto/create-leave-request.dto");
const update_leave_request_dto_1 = require("./dto/update-leave-request.dto");
const leave_request_entity_1 = require("./entities/leave-request.entity");
let LeaveRequestsController = class LeaveRequestsController {
    constructor(leaveRequestsService) {
        this.leaveRequestsService = leaveRequestsService;
    }
    async create(createLeaveRequestDto) {
        return this.leaveRequestsService.create(createLeaveRequestDto);
    }
    async findAll() {
        return this.leaveRequestsService.findAll();
    }
    async getStats(employeeId) {
        return this.leaveRequestsService.getLeaveStats(employeeId);
    }
    async findByStatus(status) {
        return this.leaveRequestsService.findByStatus(status);
    }
    async findByEmployee(employeeId) {
        return this.leaveRequestsService.findByEmployee(employeeId);
    }
    async approve(id, approvedBy, approvalRemarks) {
        return this.leaveRequestsService.approve(id, approvedBy, approvalRemarks);
    }
    async reject(id, rejectionRemarks, approvedBy) {
        return this.leaveRequestsService.reject(id, rejectionRemarks, approvedBy);
    }
    async findOne(id) {
        return this.leaveRequestsService.findOne(id);
    }
    async update(id, updateLeaveRequestDto) {
        return this.leaveRequestsService.update(id, updateLeaveRequestDto);
    }
    async remove(id) {
        return this.leaveRequestsService.remove(id);
    }
};
exports.LeaveRequestsController = LeaveRequestsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new leave request" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Leave request created successfully",
        type: leave_request_entity_1.LeaveRequest,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_leave_request_dto_1.CreateLeaveRequestDto]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all leave requests" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all leave requests",
        type: [leave_request_entity_1.LeaveRequest],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("stats"),
    (0, swagger_1.ApiOperation)({ summary: "Get leave request statistics" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Leave request statistics" }),
    __param(0, (0, common_1.Query)("employeeId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)("status/:status"),
    (0, swagger_1.ApiOperation)({ summary: "Get leave requests by status" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Leave requests by status",
        type: [leave_request_entity_1.LeaveRequest],
    }),
    __param(0, (0, common_1.Param)("status")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "findByStatus", null);
__decorate([
    (0, common_1.Get)("employee/:employeeId"),
    (0, swagger_1.ApiOperation)({ summary: "Get leave requests by employee" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Employee leave requests",
        type: [leave_request_entity_1.LeaveRequest],
    }),
    __param(0, (0, common_1.Param)("employeeId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "findByEmployee", null);
__decorate([
    (0, common_1.Post)(":id/approve"),
    (0, swagger_1.ApiOperation)({ summary: "Approve leave request" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Leave request approved",
        type: leave_request_entity_1.LeaveRequest,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)("approvedBy")),
    __param(2, (0, common_1.Body)("approvalRemarks")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "approve", null);
__decorate([
    (0, common_1.Post)(":id/reject"),
    (0, swagger_1.ApiOperation)({ summary: "Reject leave request" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Leave request rejected",
        type: leave_request_entity_1.LeaveRequest,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)("rejectionRemarks")),
    __param(2, (0, common_1.Body)("approvedBy")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "reject", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get leave request by ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Leave request found",
        type: leave_request_entity_1.LeaveRequest,
    }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update leave request" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Leave request updated",
        type: leave_request_entity_1.LeaveRequest,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_leave_request_dto_1.UpdateLeaveRequestDto]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete leave request" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Leave request deleted" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "remove", null);
exports.LeaveRequestsController = LeaveRequestsController = __decorate([
    (0, swagger_1.ApiTags)("leave-requests"),
    (0, common_1.Controller)("leave-requests"),
    __metadata("design:paramtypes", [leave_requests_service_1.LeaveRequestsService])
], LeaveRequestsController);
//# sourceMappingURL=leave-requests.controller.js.map