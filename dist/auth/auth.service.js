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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("../employees/entities/employee.entity");
const bcrypt = require("bcryptjs");
const admin_entity_1 = require("./entities/admin.entity");
let AuthService = class AuthService {
    constructor(jwtService, configService, employeesRepository, adminRepository) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.employeesRepository = employeesRepository;
        this.adminRepository = adminRepository;
    }
    async onApplicationBootstrap() {
        const adminUsername = this.configService.get("ADMIN_USERNAME") || "admin";
        const adminPassword = this.configService.get("ADMIN_PASSWORD") || "admin123";
        const existingAdmin = await this.adminRepository.findOne({ where: { username: adminUsername } });
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            const initialAdmin = this.adminRepository.create({
                username: adminUsername,
                password: hashedPassword,
                name: "Super Administrator",
                role: "CEO",
                branch: "Kathmandu",
            });
            await this.adminRepository.save(initialAdmin);
            console.log(`Initial admin seeded: ${adminUsername}`);
        }
    }
    async validateAdmin(username, password) {
        const admin = await this.adminRepository.findOne({ where: { username } });
        if (admin) {
            const isPasswordValid = await bcrypt.compare(password, admin.password);
            if (isPasswordValid) {
                return {
                    id: admin.id,
                    username: admin.username,
                    role: "admin",
                    roleTitle: admin.role || "Branch Admin",
                    name: admin.name || admin.username,
                    branch: admin.branch || "Kathmandu",
                    email: admin.email,
                    phone: admin.phone,
                    photo: admin.photo,
                };
            }
            return null;
        }
        const adminUsername = this.configService.get("ADMIN_USERNAME") || "admin";
        const adminPassword = this.configService.get("ADMIN_PASSWORD") || "admin123";
        if (username === adminUsername && password === adminPassword) {
            return {
                id: "admin-env",
                username: adminUsername,
                role: "admin",
                roleTitle: "System Admin",
                name: "System Administrator",
                branch: "Kathmandu"
            };
        }
        return null;
    }
    async validateSuperAdmin(username, password) {
        const adminUsername = this.configService.get("ADMIN_USERNAME") || "admin";
        const adminPassword = this.configService.get("ADMIN_PASSWORD") || "admin123";
        if (username === adminUsername) {
            const adminInDb = await this.adminRepository.findOne({ where: { username: adminUsername } });
            let isPasswordValid = false;
            if (adminInDb) {
                isPasswordValid = await bcrypt.compare(password, adminInDb.password);
            }
            else {
                isPasswordValid = (password === adminPassword);
            }
            if (isPasswordValid) {
                return {
                    id: "admin-env",
                    username: adminUsername,
                    role: "superadmin",
                    roleTitle: adminInDb?.role || "Super Admin",
                    name: adminInDb?.name || "Super Administrator",
                    branch: "All Branches",
                    email: adminInDb?.email,
                    phone: adminInDb?.phone,
                    photo: adminInDb?.photo,
                };
            }
            return null;
        }
        const admin = await this.adminRepository.findOne({ where: { username } });
        if (admin && (admin.role === "Super Admin" || admin.role === "CEO" || String(admin.role).toLowerCase().includes("super admin"))) {
            const isPasswordValid = await bcrypt.compare(password, admin.password);
            if (isPasswordValid) {
                return {
                    id: admin.id,
                    username: admin.username,
                    role: "superadmin",
                    roleTitle: admin.role,
                    name: admin.name || admin.username,
                    branch: "All Branches",
                    email: admin.email,
                    phone: admin.phone,
                    photo: admin.photo,
                };
            }
        }
        return null;
    }
    async validateEmployee(employeeId, password) {
        const employee = await this.employeesRepository.findOne({
            where: { employeeId },
        });
        if (!employee) {
            return null;
        }
        let isValid = false;
        if (employee.password) {
            isValid = await bcrypt.compare(password, employee.password);
        }
        else {
            const defaultPassword = this.configService.get("DEFAULT_EMPLOYEE_PASSWORD") ||
                "employee123";
            isValid = password === defaultPassword;
        }
        if (isValid) {
            return {
                id: employee.id,
                username: employee.employeeId,
                role: "employee",
                employeeId: employee.employeeId,
                name: employee.name,
                email: employee.email,
                department: employee.department,
                branch: employee.branch,
                mustChangePassword: employee.mustChangePassword,
            };
        }
        return null;
    }
    async changePassword(employeeId, currentPassword, newPassword) {
        const employee = await this.employeesRepository.findOne({
            where: { employeeId },
        });
        if (!employee) {
            throw new Error("Employee not found");
        }
        let isCurrentPasswordValid = false;
        if (employee.password) {
            isCurrentPasswordValid = await bcrypt.compare(currentPassword, employee.password);
        }
        else {
            const defaultPassword = this.configService.get("DEFAULT_EMPLOYEE_PASSWORD") ||
                "employee123";
            isCurrentPasswordValid = currentPassword === defaultPassword;
        }
        if (!isCurrentPasswordValid) {
            throw new Error("Invalid current password");
        }
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        await this.employeesRepository.update(employee.id, {
            password: hashedNewPassword,
            mustChangePassword: false,
        });
        return true;
    }
    async changeAdminPassword(adminId, currentPassword, newPassword) {
        const resolvedId = await this.resolveAdminId(adminId);
        const admin = await this.adminRepository.findOne({ where: { id: resolvedId } });
        if (!admin) {
            throw new Error("Admin not found in database");
        }
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, admin.password);
        if (!isCurrentPasswordValid) {
            throw new Error("Invalid current password");
        }
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        await this.adminRepository.update(admin.id, {
            password: hashedNewPassword,
        });
        return true;
    }
    async login(user) {
        const payload = { username: user.username, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                roleTitle: user.roleTitle,
                employeeId: user.employeeId,
                name: user.name,
                email: user.email,
                phone: user.phone,
                department: user.department,
                branch: user.branch,
                photo: user.photo,
                mustChangePassword: user.mustChangePassword,
            },
        };
    }
    async validateToken(token) {
        try {
            return this.jwtService.verify(token);
        }
        catch (error) {
            return null;
        }
    }
    async createAdmin(adminData) {
        const hashedPassword = await bcrypt.hash(adminData.password, 10);
        const adminInstance = this.adminRepository.create({
            username: adminData.username,
            password: hashedPassword,
            name: adminData.name,
            role: adminData.role,
            branch: adminData.branch,
            email: adminData.email,
            phone: adminData.phone,
        });
        const result = await this.adminRepository.save(adminInstance);
        return result;
    }
    async findAllAdmins() {
        return this.adminRepository.find({
            order: { createdAt: "DESC" },
        });
    }
    async resolveAdminId(id) {
        if (id !== "admin-env")
            return id;
        const adminUsername = this.configService.get("ADMIN_USERNAME") || "admin";
        const admin = await this.adminRepository.findOne({ where: { username: adminUsername } });
        if (!admin?.id)
            throw new common_1.ForbiddenException("Super admin record not found");
        return admin.id;
    }
    async updateAdmin(id, updates) {
        let resolvedId = id;
        if (id === "admin-env") {
            const adminUsername = this.configService.get("ADMIN_USERNAME") || "admin";
            const adminInDb = await this.adminRepository.findOne({ where: { username: adminUsername } });
            if (!adminInDb) {
                const fallback = await this.adminRepository.findOne({ where: { role: "CEO" } });
                if (!fallback) {
                    throw new Error("Super Admin record not found in database. Please restart server to re-seed.");
                }
                resolvedId = fallback.id;
            }
            else {
                resolvedId = adminInDb.id;
            }
        }
        else {
            resolvedId = await this.resolveAdminId(id);
        }
        if (updates && typeof updates === 'object') {
            Object.keys(updates).forEach((key) => {
                if (typeof updates[key] === 'string') {
                    const val = updates[key].trim();
                    if (val.startsWith('data:image') || val.startsWith('blob:')) {
                        delete updates[key];
                    }
                }
            });
        }
        await this.adminRepository.update(resolvedId, updates);
        const updated = await this.adminRepository.findOne({ where: { id: resolvedId } });
        if (!updated) {
            throw new Error("Admin not found after update");
        }
        return updated;
    }
    async getAdminRecordForPhoto(id) {
        const resolvedId = await this.resolveAdminId(id);
        const admin = await this.adminRepository.findOne({ where: { id: resolvedId } });
        if (!admin) {
            throw new common_1.NotFoundException("Admin not found");
        }
        return admin;
    }
    async updateAdminPhoto(id, photo) {
        const resolvedId = await this.resolveAdminId(id);
        await this.adminRepository.update(resolvedId, { photo });
        const updated = await this.adminRepository.findOne({ where: { id: resolvedId } });
        if (!updated) {
            throw new Error("Admin not found after photo update");
        }
        return updated;
    }
    async deleteAdminBySuperAdmin(actor, targetId) {
        const actorRole = String(actor?.role || "").trim().toLowerCase().replace(/\s/g, "");
        if (actorRole !== "superadmin") {
            throw new common_1.ForbiddenException("Only Super Admin can delete admins.");
        }
        const resolvedTargetId = await this.resolveAdminId(targetId);
        const target = await this.adminRepository.findOne({ where: { id: resolvedTargetId } });
        if (!target)
            throw new Error("Admin not found");
        const envUsername = this.configService.get("ADMIN_USERNAME") || "admin";
        const envAdmin = await this.adminRepository.findOne({ where: { username: envUsername } });
        if (envAdmin?.id && envAdmin.id === target.id) {
            throw new common_1.ForbiddenException("Cannot delete Super Admin account.");
        }
        if (target.role === "Super Admin" || target.role === "CEO") {
            throw new common_1.ForbiddenException("Cannot delete a Super Admin account.");
        }
        await this.adminRepository.delete(target.id);
    }
    async updateAdminPasswordManual(id, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        if (id === "admin-env") {
            const adminUsername = this.configService.get("ADMIN_USERNAME") || "admin";
            await this.adminRepository.update({ username: adminUsername }, { password: hashedPassword });
            return;
        }
        const resolvedId = await this.resolveAdminId(id);
        await this.adminRepository.update(resolvedId, { password: hashedPassword });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(3, (0, typeorm_1.InjectRepository)(admin_entity_1.Admin)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AuthService);
//# sourceMappingURL=auth.service.js.map