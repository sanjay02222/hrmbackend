import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { Response } from "express";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    adminLogin(loginDto: LoginDto, response: Response): Promise<{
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
    superAdminLogin(loginDto: LoginDto, response: Response): Promise<{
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
    employeeLogin(loginDto: LoginDto, response: Response): Promise<{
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
    logout(response: Response): Promise<{
        message: string;
    }>;
    debugToken(request: any): Promise<any>;
    changePassword(changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    changeAdminPassword(changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    findAllAdmins(): Promise<import("./entities/admin.entity").Admin[]>;
    createAdmin(adminData: any): Promise<import("./entities/admin.entity").Admin>;
    updateAdmin(id: string, updates: any): Promise<import("./entities/admin.entity").Admin>;
    resetAdminPassword(id: string, password: string): Promise<void>;
    updateAdminPhoto(id: string, file?: Express.Multer.File): Promise<{
        message: string;
        photoUrl: string;
    }>;
    deleteAdminBySuperAdmin(id: string, req: any): Promise<void>;
}
