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
exports.AttendanceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const attendance_service_1 = require("./attendance.service");
const create_attendance_dto_1 = require("./dto/create-attendance.dto");
const update_attendance_dto_1 = require("./dto/update-attendance.dto");
const attendance_entity_1 = require("./entities/attendance.entity");
let AttendanceController = class AttendanceController {
    constructor(attendanceService) {
        this.attendanceService = attendanceService;
    }
    async create(createAttendanceDto) {
        try {
            return await this.attendanceService.create(createAttendanceDto);
        }
        catch (error) {
            throw new common_1.BadRequestException(error.message);
        }
    }
    async findAll() {
        return this.attendanceService.findAll();
    }
    async getReport(dateFilter = "daily", employeeId, startDate, endDate, branch) {
        try {
            return await this.attendanceService.getAttendanceReport(dateFilter, employeeId, startDate, endDate, branch);
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message);
        }
    }
    async findByEmployee(employeeId, startDate, endDate) {
        return this.attendanceService.findByEmployee(employeeId, startDate, endDate);
    }
    async checkIn(employeeId, req) {
        try {
            const ipAddress = req.ip || req.connection?.remoteAddress;
            return await this.attendanceService.checkIn(employeeId, ipAddress, req);
        }
        catch (error) {
            if (error instanceof common_1.ForbiddenException)
                throw error;
            throw new common_1.BadRequestException(error.message);
        }
    }
    async checkOut(attendanceId) {
        try {
            return await this.attendanceService.checkOut(attendanceId);
        }
        catch (error) {
            throw new common_1.BadRequestException(error.message);
        }
    }
    async findOne(id) {
        return this.attendanceService.findOne(id);
    }
    async update(id, updateAttendanceDto) {
        return this.attendanceService.update(id, updateAttendanceDto);
    }
    async remove(id) {
        return this.attendanceService.remove(id);
    }
};
exports.AttendanceController = AttendanceController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create attendance record" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Attendance created successfully",
        type: attendance_entity_1.Attendance,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_attendance_dto_1.CreateAttendanceDto]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all attendance records" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all attendance records",
        type: [attendance_entity_1.Attendance],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("report"),
    (0, swagger_1.ApiOperation)({ summary: "Get attendance report" }),
    (0, swagger_1.ApiQuery)({
        name: "dateFilter",
        enum: ["daily", "weekly", "monthly", "custom"],
        required: false,
    }),
    (0, swagger_1.ApiQuery)({ name: "employeeId", required: false }),
    (0, swagger_1.ApiQuery)({ name: "startDate", required: false }),
    (0, swagger_1.ApiQuery)({ name: "endDate", required: false }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Attendance report with statistics",
    }),
    (0, swagger_1.ApiQuery)({ name: "branch", required: false }),
    __param(0, (0, common_1.Query)("dateFilter")),
    __param(1, (0, common_1.Query)("employeeId")),
    __param(2, (0, common_1.Query)("startDate")),
    __param(3, (0, common_1.Query)("endDate")),
    __param(4, (0, common_1.Query)("branch")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "getReport", null);
__decorate([
    (0, common_1.Get)("employee/:employeeId"),
    (0, swagger_1.ApiOperation)({ summary: "Get attendance by employee" }),
    (0, swagger_1.ApiQuery)({ name: "startDate", required: false }),
    (0, swagger_1.ApiQuery)({ name: "endDate", required: false }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Employee attendance records",
        type: [attendance_entity_1.Attendance],
    }),
    __param(0, (0, common_1.Param)("employeeId")),
    __param(1, (0, common_1.Query)("startDate")),
    __param(2, (0, common_1.Query)("endDate")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "findByEmployee", null);
__decorate([
    (0, common_1.Post)("check-in/:employeeId"),
    (0, swagger_1.ApiOperation)({ summary: "Check in employee" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Check-in successful",
        type: attendance_entity_1.Attendance,
    }),
    __param(0, (0, common_1.Param)("employeeId")),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "checkIn", null);
__decorate([
    (0, common_1.Post)("check-out/:attendanceId"),
    (0, swagger_1.ApiOperation)({ summary: "Check out employee" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Check-out successful",
        type: attendance_entity_1.Attendance,
    }),
    __param(0, (0, common_1.Param)("attendanceId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "checkOut", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get attendance by ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Attendance record found",
        type: attendance_entity_1.Attendance,
    }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update attendance record" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Attendance updated successfully",
        type: attendance_entity_1.Attendance,
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_attendance_dto_1.UpdateAttendanceDto]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete attendance record" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Attendance deleted successfully" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "remove", null);
exports.AttendanceController = AttendanceController = __decorate([
    (0, swagger_1.ApiTags)("attendance"),
    (0, common_1.Controller)("attendance"),
    __metadata("design:paramtypes", [attendance_service_1.AttendanceService])
], AttendanceController);
//# sourceMappingURL=attendance.controller.js.map