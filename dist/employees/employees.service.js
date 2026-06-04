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
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("./entities/employee.entity");
const bcrypt = require("bcryptjs");
let EmployeesService = class EmployeesService {
    constructor(employeesRepository) {
        this.employeesRepository = employeesRepository;
    }
    async create(createEmployeeDto) {
        const existingEmployee = await this.employeesRepository.findOne({
            where: { employeeId: createEmployeeDto.employeeId },
        });
        if (existingEmployee) {
            throw new Error(`Employee ID ${createEmployeeDto.employeeId} already exists`);
        }
        let password = createEmployeeDto.password;
        if (!password) {
            password = "employee123";
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const employeeData = {
            ...createEmployeeDto,
            status: createEmployeeDto.status || "Active",
            joinDate: createEmployeeDto.joinDate
                ? new Date(createEmployeeDto.joinDate)
                : new Date(),
            password: hashedPassword,
            mustChangePassword: true,
        };
        const employee = this.employeesRepository.create(employeeData);
        return this.employeesRepository.save(employee);
    }
    async findAll() {
        return this.employeesRepository.find({
            order: { createdAt: "DESC" },
        });
    }
    async findOne(id) {
        return this.employeesRepository.findOne({
            where: { id },
            relations: ["attendances", "leaveRequests"],
        });
    }
    async findByEmployeeId(employeeId) {
        return this.employeesRepository.findOne({
            where: { employeeId },
        });
    }
    async update(id, updateEmployeeDto) {
        if (updateEmployeeDto && typeof updateEmployeeDto === 'object') {
            Object.keys(updateEmployeeDto).forEach((key) => {
                if (typeof updateEmployeeDto[key] === 'string') {
                    const val = updateEmployeeDto[key].trim();
                    if (val.startsWith('data:image') || val.startsWith('blob:')) {
                        delete updateEmployeeDto[key];
                    }
                }
            });
        }
        await this.employeesRepository.update(id, updateEmployeeDto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.employeesRepository.delete(id);
    }
    async updatePhoto(id, photo) {
        await this.employeesRepository.update(id, { photo });
        return this.findOne(id);
    }
    async updateCredentials(id, credentialsDto) {
        const hashedPassword = await bcrypt.hash(credentialsDto.password, 10);
        const updateData = {
            password: hashedPassword,
            mustChangePassword: credentialsDto.mustChangePassword ?? true,
        };
        if (credentialsDto.email) {
            updateData.email = credentialsDto.email;
        }
        await this.employeesRepository.update(id, updateData);
        return this.findOne(id);
    }
    async getAttendanceStats(employeeId) {
        const employee = await this.findByEmployeeId(employeeId);
        if (!employee) {
            return null;
        }
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const attendances = await this.employeesRepository
            .createQueryBuilder("employee")
            .leftJoinAndSelect("employee.attendances", "attendance")
            .where("employee.id = :id", { id: employee.id })
            .andWhere("attendance.date >= :thirtyDaysAgo", { thirtyDaysAgo })
            .getRawMany();
        const presentDays = attendances.filter((att) => att.attendance_status === "Present").length;
        const absentDays = attendances.filter((att) => att.attendance_status === "Absent").length;
        const attendanceRate = attendances.length > 0
            ? Math.round((presentDays / attendances.length) * 100)
            : 0;
        return {
            totalDays: attendances.length,
            presentDays,
            absentDays,
            attendanceRate,
        };
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map