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
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_entity_1 = require("./entities/attendance.entity");
const global_settings_service_1 = require("../global-settings/global-settings.service");
const ip_settings_service_1 = require("../ip-settings/ip-settings.service");
let AttendanceService = class AttendanceService {
    constructor(attendanceRepository, settingsService, ipSettingsService) {
        this.attendanceRepository = attendanceRepository;
        this.settingsService = settingsService;
        this.ipSettingsService = ipSettingsService;
    }
    async create(createAttendanceDto) {
        const attendance = this.attendanceRepository.create(createAttendanceDto);
        return this.attendanceRepository.save(attendance);
    }
    async findAll() {
        return this.attendanceRepository.find({
            relations: ["employee"],
            order: { date: "DESC", createdAt: "DESC" },
        });
    }
    async findByEmployee(employeeId, startDate, endDate) {
        const query = this.attendanceRepository
            .createQueryBuilder("attendance")
            .leftJoinAndSelect("attendance.employee", "employee")
            .where("employee.id = :employeeId", { employeeId });
        if (startDate) {
            query.andWhere("attendance.date >= :startDate", { startDate });
        }
        if (endDate) {
            query.andWhere("attendance.date <= :endDate", { endDate });
        }
        return query.orderBy("attendance.date", "DESC").getMany();
    }
    async findByDateRange(startDate, endDate) {
        return this.attendanceRepository
            .createQueryBuilder("attendance")
            .leftJoinAndSelect("attendance.employee", "employee")
            .where("attendance.date >= :startDate", { startDate })
            .andWhere("attendance.date <= :endDate", { endDate })
            .orderBy("attendance.date", "DESC")
            .addOrderBy("employee.name", "ASC")
            .getMany();
    }
    async findOne(id) {
        return this.attendanceRepository.findOne({
            where: { id },
            relations: ["employee"],
        });
    }
    async update(id, updateAttendanceDto) {
        await this.attendanceRepository.update(id, updateAttendanceDto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.attendanceRepository.delete(id);
    }
    async getAttendanceReport(dateFilter, employeeId, customStartDate, customEndDate, branch) {
        try {
            const getNepalDateStr = (date = new Date()) => {
                return new Intl.DateTimeFormat('en-CA', {
                    timeZone: 'Asia/Kathmandu',
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                }).format(date);
            };
            const todayStr = getNepalDateStr();
            let startStr;
            let endStr = todayStr;
            if (customStartDate && customEndDate) {
                startStr = customStartDate;
                endStr = customEndDate;
            }
            else {
                switch (dateFilter) {
                    case "daily":
                        startStr = todayStr;
                        endStr = todayStr;
                        break;
                    case "weekly":
                        const weekAgo = new Date();
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        startStr = getNepalDateStr(weekAgo);
                        break;
                    case "monthly":
                        const monthAgo = new Date();
                        monthAgo.setDate(monthAgo.getDate() - 30);
                        startStr = getNepalDateStr(monthAgo);
                        break;
                    default:
                        startStr = todayStr;
                }
            }
            const query = this.attendanceRepository
                .createQueryBuilder("attendance")
                .leftJoinAndSelect("attendance.employee", "employee")
                .where("attendance.date >= :startStr", { startStr })
                .andWhere("attendance.date <= :endStr", { endStr });
            if (employeeId) {
                query.andWhere("employee.id = :employeeId", { employeeId });
            }
            if (branch) {
                query.andWhere("LOWER(employee.branch) = LOWER(:branch)", { branch });
            }
            const attendances = await query
                .orderBy("attendance.date", "DESC")
                .getMany();
            let absentEmployees = [];
            if (dateFilter === "daily" || (customStartDate === customEndDate && customStartDate)) {
                const reportDateStr = customStartDate || todayStr;
                const employeeWhere = { status: "Active" };
                if (branch) {
                    employeeWhere.branch = branch;
                }
                const allEmployees = await this.attendanceRepository.manager.find("Employee", { where: employeeWhere });
                const leaveRequests = await this.attendanceRepository.manager.find("LeaveRequest", {
                    where: {
                        status: "Approved",
                    }
                });
                const presentIds = new Set(attendances.map(a => a.employee?.id));
                absentEmployees = allEmployees
                    .filter(emp => !presentIds.has(emp.id))
                    .map(emp => {
                    const isOnLeave = leaveRequests.find(lr => {
                        const empIdMatch = lr.employee?.id === emp.id || lr.employeeId === emp.id;
                        if (!empIdMatch)
                            return false;
                        const startStr = lr.startDate instanceof Date ? lr.startDate.toISOString().slice(0, 10) : String(lr.startDate || "").slice(0, 10);
                        const endStr = lr.endDate instanceof Date ? lr.endDate.toISOString().slice(0, 10) : String(lr.endDate || "").slice(0, 10);
                        return reportDateStr >= startStr && reportDateStr <= endStr;
                    });
                    return {
                        ...emp,
                        status: isOnLeave ? "On Leave" : "Absent",
                        leaveType: isOnLeave ? isOnLeave.leaveType : null
                    };
                });
            }
            const stats = {
                totalPresent: attendances.length,
                present: attendances.filter((a) => a.status === "Present").length,
                absentCount: absentEmployees.filter(e => e.status === "Absent").length,
                onLeaveCount: absentEmployees.filter(e => e.status === "On Leave").length,
                late: attendances.filter((a) => {
                    if (!a.checkInTime)
                        return false;
                    const [hour, minute] = a.checkInTime.split(":").map(Number);
                    return hour > 10 || (hour === 10 && minute > 14);
                }).length,
                earlyDeparture: attendances.filter((a) => {
                    if (!a.checkOutTime)
                        return false;
                    const [hour, minute] = a.checkOutTime.split(":").map(Number);
                    return hour < 16 || (hour === 16 && minute < 45);
                }).length,
            };
            const branchNames = ["Butwal", "Kathmandu", "Pokhara", "Nepalgunj"];
            const branchStats = branchNames.map(bName => {
                const bAttendances = attendances.filter(a => {
                    const b = a.employee?.branch;
                    return b && b.trim().toLowerCase() === bName.toLowerCase();
                });
                const bAbsents = absentEmployees.filter(e => {
                    const b = e.branch;
                    return b && b.trim().toLowerCase() === bName.toLowerCase();
                });
                return {
                    branch: bName,
                    total: bAttendances.length + bAbsents.length,
                    present: bAttendances.filter(a => a.status === "Present").length,
                    absent: bAbsents.filter(e => e.status === "Absent").length,
                    onLeave: bAbsents.filter(e => e.status === "On Leave").length,
                    late: bAttendances.filter(a => {
                        if (!a.checkInTime)
                            return false;
                        const [h, m] = a.checkInTime.split(":").map(Number);
                        return h > 10 || (h === 10 && m > 14);
                    }).length,
                    early: bAttendances.filter(a => {
                        if (!a.checkOutTime)
                            return false;
                        const [h, m] = a.checkOutTime.split(":").map(Number);
                        return h < 16 || (h === 16 && m < 45);
                    }).length,
                };
            });
            return {
                attendances,
                absentEmployees,
                stats: { ...stats, branchStats },
                dateRange: { startDate: startStr, endDate: endStr },
            };
        }
        catch (error) {
            console.error("Error generating attendance report:", error);
            throw new Error(`Failed to generate attendance report: ${error.message}`);
        }
    }
    async checkIn(employeeId, ipAddress, request) {
        try {
            const employee = await this.attendanceRepository.manager.findOne("Employee", { where: { id: employeeId } });
            if (!employee)
                throw new Error("Employee not found");
            if (request) {
                const branch = employee.branch || "Kathmandu";
                const ipCheck = await this.ipSettingsService.validateBranchIpAddress(request, branch);
                if (!ipCheck.valid) {
                    throw new common_1.ForbiddenException(`Check-in not allowed: ${ipCheck.message}`);
                }
            }
            const now = new Date();
            const nplFormatter = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Kathmandu',
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
            const parts = nplFormatter.formatToParts(now);
            const year = parts.find(p => p.type === 'year').value;
            const month = parts.find(p => p.type === 'month').value;
            const day = parts.find(p => p.type === 'day').value;
            const hour = parts.find(p => p.type === 'hour').value;
            const minute = parts.find(p => p.type === 'minute').value;
            const today = `${year}-${month}-${day}`;
            const checkInTime = `${hour}:${minute}`;
            const existingAttendance = await this.attendanceRepository.findOne({
                where: {
                    employee: { id: employeeId },
                    date: today,
                },
                relations: ["employee"],
            });
            if (existingAttendance) {
                throw new Error("Already checked in today");
            }
            const attendance = this.attendanceRepository.create({
                employee: { id: employeeId },
                date: today,
                checkInTime,
                status: "Present",
                ipAddress,
            });
            return this.attendanceRepository.save(attendance);
        }
        catch (error) {
            console.error("Error during check-in:", error);
            throw error;
        }
    }
    async checkOut(attendanceId) {
        try {
            const attendance = await this.findOne(attendanceId);
            if (!attendance) {
                throw new Error("Attendance record not found");
            }
            if (attendance.checkOutTime) {
                throw new Error("Already checked out");
            }
            const now = new Date();
            const nplFormatter = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Kathmandu',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
            const checkOutTime = nplFormatter.format(now);
            const [checkInHour, checkInMinute] = attendance.checkInTime
                .split(":")
                .map(Number);
            const [checkOutHour, checkOutMinute] = checkOutTime.split(":").map(Number);
            const checkInMinutes = checkInHour * 60 + checkInMinute;
            const checkOutMinutes = checkOutHour * 60 + checkOutMinute;
            const workMinutes = checkOutMinutes - checkInMinutes;
            const workHours = workMinutes / 60;
            await this.attendanceRepository.update(attendanceId, {
                checkOutTime,
                workHours: Math.max(0, workHours),
            });
            return this.findOne(attendanceId);
        }
        catch (error) {
            console.error("Error during check-out:", error);
            throw error;
        }
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(attendance_entity_1.Attendance)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        global_settings_service_1.GlobalSettingsService,
        ip_settings_service_1.IpSettingsService])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map