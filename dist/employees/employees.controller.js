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
exports.EmployeesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const swagger_1 = require("@nestjs/swagger");
const employees_service_1 = require("./employees.service");
const create_employee_dto_1 = require("./dto/create-employee.dto");
const update_employee_dto_1 = require("./dto/update-employee.dto");
const employee_entity_1 = require("./entities/employee.entity");
const update_credentials_dto_1 = require("./dto/update-credentials.dto");
const jwt_cookie_guard_1 = require("../auth/guards/jwt-cookie.guard");
const save_profile_image_helper_1 = require("../upload/save-profile-image.helper");
let EmployeesController = class EmployeesController {
    constructor(employeesService) {
        this.employeesService = employeesService;
    }
    async create(createEmployeeDto) {
        return this.employeesService.create(createEmployeeDto);
    }
    async findAll() {
        return this.employeesService.findAll();
    }
    async findOne(id) {
        return this.employeesService.findOne(id);
    }
    async update(id, updateEmployeeDto) {
        return this.employeesService.update(id, updateEmployeeDto);
    }
    async updatePhoto(id, file) {
        const existing = await this.employeesService.findOne(id);
        if (!existing) {
            throw new common_1.NotFoundException("Employee not found");
        }
        const publicUrl = await (0, save_profile_image_helper_1.saveProfileImageFromUpload)(file, "employees");
        (0, save_profile_image_helper_1.removeStoredUpload)(existing.photo);
        await this.employeesService.updatePhoto(id, publicUrl);
        return {
            message: "Photo updated successfully",
            photoUrl: publicUrl,
        };
    }
    async updateCredentials(id, credentialsDto) {
        return this.employeesService.updateCredentials(id, credentialsDto);
    }
    async remove(id) {
        return this.employeesService.remove(id);
    }
    async removeBySuperAdmin(id, req) {
        if (req?.user?.role !== "superadmin") {
            throw new common_1.ForbiddenException("Only Super Admin can delete employees.");
        }
        return this.employeesService.remove(id);
    }
    async getAttendanceStats(id) {
        return this.employeesService.getAttendanceStats(id);
    }
};
exports.EmployeesController = EmployeesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new employee" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Employee created successfully",
        type: employee_entity_1.Employee,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Bad Request" }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_employee_dto_1.CreateEmployeeDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all employees" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all employees",
        type: [employee_entity_1.Employee],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get employee by ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Employee found", type: employee_entity_1.Employee }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Employee not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update employee information" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Employee updated successfully",
        type: employee_entity_1.Employee,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Employee not found" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_employee_dto_1.UpdateEmployeeDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(":id/photo"),
    (0, swagger_1.ApiOperation)({ summary: "Update employee photo" }),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Photo updated successfully" }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: "object",
            properties: {
                photo: {
                    type: "string",
                    format: "binary",
                },
            },
        },
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("photo", {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "updatePhoto", null);
__decorate([
    (0, common_1.Patch)(":id/credentials"),
    (0, swagger_1.ApiOperation)({ summary: "Update employee credentials (Admin)" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Credentials updated" }),
    (0, swagger_1.ApiBody)({ type: update_credentials_dto_1.UpdateCredentialsDto }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_credentials_dto_1.UpdateCredentialsDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "updateCredentials", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete employee" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Employee deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Employee not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(":id/superadmin"),
    (0, common_1.UseGuards)(jwt_cookie_guard_1.JwtCookieGuard),
    (0, swagger_1.ApiOperation)({ summary: "Delete employee (Super Admin only)" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Employee deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 403, description: "Forbidden" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "removeBySuperAdmin", null);
__decorate([
    (0, common_1.Get)(":id/attendance-stats"),
    (0, swagger_1.ApiOperation)({ summary: "Get employee attendance statistics" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Attendance statistics" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "getAttendanceStats", null);
exports.EmployeesController = EmployeesController = __decorate([
    (0, swagger_1.ApiTags)("employees"),
    (0, common_1.Controller)("employees"),
    __metadata("design:paramtypes", [employees_service_1.EmployeesService])
], EmployeesController);
//# sourceMappingURL=employees.controller.js.map