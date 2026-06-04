import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnApplicationBootstrap,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Employee } from "../employees/entities/employee.entity";
import * as bcrypt from "bcryptjs";
import { Admin } from "./entities/admin.entity";

@Injectable()
export class AuthService implements OnApplicationBootstrap {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    @InjectRepository(Employee)
    private employeesRepository: Repository<Employee>,
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,
  ) {}

  async onApplicationBootstrap() {
    const adminUsername = this.configService.get<string>("ADMIN_USERNAME") || "admin";
    const adminPassword = this.configService.get<string>("ADMIN_PASSWORD") || "admin123";
    
    const existingAdmin = await this.adminRepository.findOne({ where: { username: adminUsername } });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      const initialAdmin = this.adminRepository.create({
        username: adminUsername,
        password: hashedPassword,
        name: "Super Administrator",
        role: "CEO", // Default role for super admin
        branch: "Kathmandu",
      });
      await this.adminRepository.save(initialAdmin);
      console.log(`Initial admin seeded: ${adminUsername}`);
    }
  }

  async validateAdmin(username: string, password: string): Promise<any> {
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
      return null; // DB check failed, do NOT fallback to .env
    }

    // Fallback to env for initial setup or if DB admin is not found
    const adminUsername =
      this.configService.get<string>("ADMIN_USERNAME") || "admin";
    const adminPassword =
      this.configService.get<string>("ADMIN_PASSWORD") || "admin123";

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

  async validateSuperAdmin(username: string, password: string): Promise<any> {
    const adminUsername =
      this.configService.get<string>("ADMIN_USERNAME") || "admin";
    const adminPassword =
      this.configService.get<string>("ADMIN_PASSWORD") || "admin123";

    // Env admin is always superadmin
    if (username === adminUsername) {
      const adminInDb = await this.adminRepository.findOne({ where: { username: adminUsername } });
      let isPasswordValid = false;
      
      if (adminInDb) {
        isPasswordValid = await bcrypt.compare(password, adminInDb.password);
      } else {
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
      
      return null; // Don't let it fall through if it's the env admin but password was wrong
    }

    // Check database for Super Admin role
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

  async validateEmployee(employeeId: string, password: string): Promise<any> {
    // Find employee by employeeId
    const employee = await this.employeesRepository.findOne({
      where: { employeeId },
    });

    if (!employee) {
      return null;
    }

    let isValid = false;
    
    // Check against hashed password stored in DB
    if (employee.password) {
      isValid = await bcrypt.compare(password, employee.password);
    } else {
      // Fallback for older existing accounts without a hashed password
      const defaultPassword =
        this.configService.get<string>("DEFAULT_EMPLOYEE_PASSWORD") ||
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

  async changePassword(employeeId: string, currentPassword: string, newPassword: string): Promise<boolean> {
    const employee = await this.employeesRepository.findOne({
      where: { employeeId },
    });

    if (!employee) {
      throw new Error("Employee not found");
    }

    let isCurrentPasswordValid = false;
    
    if (employee.password) {
      isCurrentPasswordValid = await bcrypt.compare(currentPassword, employee.password);
    } else {
      const defaultPassword =
        this.configService.get<string>("DEFAULT_EMPLOYEE_PASSWORD") ||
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

  async changeAdminPassword(adminId: string, currentPassword: string, newPassword: string): Promise<boolean> {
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

  async login(user: any) {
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

  async validateToken(token: string): Promise<any> {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      return null;
    }
  }

  // Managed Admins
  async createAdmin(adminData: any): Promise<Admin> {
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
    return result as Admin;
  }

  async findAllAdmins(): Promise<Admin[]> {
    return this.adminRepository.find({
      order: { createdAt: "DESC" },
    });
  }

  private async resolveAdminId(id: string): Promise<string> {
    if (id !== "admin-env") return id;
    const adminUsername = this.configService.get<string>("ADMIN_USERNAME") || "admin";
    const admin = await this.adminRepository.findOne({ where: { username: adminUsername } });
    if (!admin?.id) throw new ForbiddenException("Super admin record not found");
    return admin.id;
  }

  async updateAdmin(id: string, updates: any): Promise<Admin> {
    let resolvedId = id;
    
    if (id === "admin-env") {
      const adminUsername = this.configService.get<string>("ADMIN_USERNAME") || "admin";
      const adminInDb = await this.adminRepository.findOne({ where: { username: adminUsername } });
      
      if (!adminInDb) {
        // If it still doesn't exist, try to find ANY admin record or recreate it as fallback
        // But throwing is safer if we expect it to be there.
        // Let's see if there's any record with name "Super Administrator"
        const fallback = await this.adminRepository.findOne({ where: { role: "CEO" } });
        if (!fallback) {
          throw new Error("Super Admin record not found in database. Please restart server to re-seed.");
        }
        resolvedId = fallback.id;
      } else {
        resolvedId = adminInDb.id;
      }
    } else {
      resolvedId = await this.resolveAdminId(id);
    }

    // Aggressively sanitize all fields to prevent base64 and blob strings from being saved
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

  async getAdminRecordForPhoto(id: string): Promise<Admin> {
    const resolvedId = await this.resolveAdminId(id);
    const admin = await this.adminRepository.findOne({ where: { id: resolvedId } });
    if (!admin) {
      throw new NotFoundException("Admin not found");
    }
    return admin;
  }

  async updateAdminPhoto(id: string, photo: string): Promise<Admin> {
    const resolvedId = await this.resolveAdminId(id);
    await this.adminRepository.update(resolvedId, { photo });
    const updated = await this.adminRepository.findOne({ where: { id: resolvedId } });
    if (!updated) {
      throw new Error("Admin not found after photo update");
    }
    return updated;
  }

  async deleteAdminBySuperAdmin(actor: any, targetId: string): Promise<void> {
    const actorRole = String(actor?.role || "").trim().toLowerCase().replace(/\s/g, "");
    if (actorRole !== "superadmin") {
      throw new ForbiddenException("Only Super Admin can delete admins.");
    }

    const resolvedTargetId = await this.resolveAdminId(targetId);
    const target = await this.adminRepository.findOne({ where: { id: resolvedTargetId } });
    if (!target) throw new Error("Admin not found");

    // Prevent deleting Super Admin (env record) to keep access intact.
    const envUsername = this.configService.get<string>("ADMIN_USERNAME") || "admin";
    const envAdmin = await this.adminRepository.findOne({ where: { username: envUsername } });
    if (envAdmin?.id && envAdmin.id === target.id) {
      throw new ForbiddenException("Cannot delete Super Admin account.");
    }

    // Also block any explicitly marked super admin roles.
    if (target.role === "Super Admin" || target.role === "CEO") {
      throw new ForbiddenException("Cannot delete a Super Admin account.");
    }

    await this.adminRepository.delete(target.id);
  }

  async updateAdminPasswordManual(id: string, newPassword: string): Promise<void> {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    if (id === "admin-env") {
      const adminUsername = this.configService.get<string>("ADMIN_USERNAME") || "admin";
      await this.adminRepository.update({ username: adminUsername }, { password: hashedPassword });
      return;
    }
    const resolvedId = await this.resolveAdminId(id);
    await this.adminRepository.update(resolvedId, { password: hashedPassword });
  }
}
