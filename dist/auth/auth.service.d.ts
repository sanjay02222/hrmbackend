import { OnApplicationBootstrap } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Repository } from "typeorm";
import { Employee } from "../employees/entities/employee.entity";
import { Admin } from "./entities/admin.entity";
export declare class AuthService implements OnApplicationBootstrap {
    private jwtService;
    private configService;
    private employeesRepository;
    private adminRepository;
    constructor(jwtService: JwtService, configService: ConfigService, employeesRepository: Repository<Employee>, adminRepository: Repository<Admin>);
    onApplicationBootstrap(): Promise<void>;
    validateAdmin(username: string, password: string): Promise<any>;
    validateSuperAdmin(username: string, password: string): Promise<any>;
    validateEmployee(employeeId: string, password: string): Promise<any>;
    changePassword(employeeId: string, currentPassword: string, newPassword: string): Promise<boolean>;
    changeAdminPassword(adminId: string, currentPassword: string, newPassword: string): Promise<boolean>;
    login(user: any): Promise<{
        access_token: string;
        user: {
            id: any;
            username: any;
            role: any;
            roleTitle: any;
            employeeId: any;
            name: any;
            email: any;
            phone: any;
            department: any;
            branch: any;
            photo: any;
            mustChangePassword: any;
        };
    }>;
    validateToken(token: string): Promise<any>;
    createAdmin(adminData: any): Promise<Admin>;
    findAllAdmins(): Promise<Admin[]>;
    private resolveAdminId;
    updateAdmin(id: string, updates: any): Promise<Admin>;
    getAdminRecordForPhoto(id: string): Promise<Admin>;
    updateAdminPhoto(id: string, photo: string): Promise<Admin>;
    deleteAdminBySuperAdmin(actor: any, targetId: string): Promise<void>;
    updateAdminPasswordManual(id: string, newPassword: string): Promise<void>;
}
