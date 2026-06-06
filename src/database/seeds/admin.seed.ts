import { DataSource } from "typeorm";
import { Employee } from "../../employees/entities/employee.entity";
import { Notice } from "../../notices/entities/notice.entity";
import { IpSetting } from "../../ip-settings/entities/ip-setting.entity";
import * as bcrypt from "bcryptjs";

export class AdminSeed {
  constructor(private dataSource: DataSource) {}

  async run(): Promise<void> {
    console.log("🌱 Running admin seed...");

    // Create default admin employee if not exists
    const employeeRepository = this.dataSource.getRepository(Employee);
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
    } else {
      console.log("ℹ️ Admin employee already exists");
    }

    // Create default welcome notice
    const noticeRepository = this.dataSource.getRepository(Notice);
    const existingNotice = await noticeRepository.findOne({
      where: { title: "Welcome to Grace International HR System" },
    });

    if (!existingNotice) {
      const welcomeNotice = noticeRepository.create({
        title: "Welcome to Grace International HR System",
        content:
          "Welcome to the Grace International HR Management System. This system helps manage employees, attendance, leave requests, and company notices. Please contact IT support for any assistance.",
        type: "General" as any,
        isActive: true,
        priority: 1,
        author: "System",
      });

      await noticeRepository.save(welcomeNotice);
      console.log("✅ Welcome notice created");
    } else {
      console.log("ℹ️ Welcome notice already exists");
    }

    // Create default IP settings
    const ipSettingRepository = this.dataSource.getRepository(IpSetting);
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
    } else {
      console.log("ℹ️ IP settings already exist");
    }

    console.log("🎉 Admin seed completed successfully!");
  }
}
