"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminSeed = void 0;
const employee_entity_1 = require("../../employees/entities/employee.entity");
const notice_entity_1 = require("../../notices/entities/notice.entity");
const ip_setting_entity_1 = require("../../ip-settings/entities/ip-setting.entity");
const bcrypt = require("bcryptjs");
class AdminSeed {
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async run() {
        console.log("🌱 Running admin seed...");
        const employeeRepository = this.dataSource.getRepository(employee_entity_1.Employee);
        const existingAdmin = await employeeRepository.findOne({
            where: { employeeId: "ADMIN001" },
        });
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash("admin123", 10);
            const adminEmployee = employeeRepository.create({
                employeeId: "ADMIN001",
                name: "System Administrator",
                email: "admin@globaleye.com",
                phone: "+1234567890",
                department: "IT",
                address: "System Administration",
                status: "Active",
                joinDate: new Date(),
                salary: 0,
            });
            await employeeRepository.save(adminEmployee);
            console.log("✅ Default admin employee created");
        }
        else {
            console.log("ℹ️ Admin employee already exists");
        }
        const noticeRepository = this.dataSource.getRepository(notice_entity_1.Notice);
        const existingNotice = await noticeRepository.findOne({
            where: { title: "Welcome to Global Eye HR System" },
        });
        if (!existingNotice) {
            const welcomeNotice = noticeRepository.create({
                title: "Welcome to Global Eye HR System",
                content: "Welcome to the Global Eye HR Management System. This system helps manage employees, attendance, leave requests, and company notices. Please contact IT support for any assistance.",
                type: "General",
                isActive: true,
                priority: 1,
                author: "System",
            });
            await noticeRepository.save(welcomeNotice);
            console.log("✅ Welcome notice created");
        }
        else {
            console.log("ℹ️ Welcome notice already exists");
        }
        const ipSettingRepository = this.dataSource.getRepository(ip_setting_entity_1.IpSetting);
        const existingIpSettings = await ipSettingRepository.findOne({
            where: { isActive: true },
        });
        if (!existingIpSettings) {
            const defaultIpSettings = ipSettingRepository.create({
                enabled: false,
                allowedIPs: ["127.0.0.1", "::1"],
                officeNetwork: "192.168.1.0/24",
                description: "Default IP settings for development",
                isActive: true,
            });
            await ipSettingRepository.save(defaultIpSettings);
            console.log("✅ Default IP settings created");
        }
        else {
            console.log("ℹ️ IP settings already exist");
        }
        console.log("🎉 Admin seed completed successfully!");
    }
}
exports.AdminSeed = AdminSeed;
//# sourceMappingURL=admin.seed.js.map