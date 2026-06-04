import { Attendance } from '../../attendance/entities/attendance.entity';
import { LeaveRequest } from '../../leave-requests/entities/leave-request.entity';
export declare class Employee {
    id: string;
    generateId(): void;
    employeeId: string;
    name: string;
    email: string;
    phone: string;
    department: string;
    branch: string;
    photo: string;
    status: string;
    address: string;
    joinDate: Date;
    salary: number;
    password?: string;
    mustChangePassword: boolean;
    attendances: Attendance[];
    leaveRequests: LeaveRequest[];
    createdAt: Date;
    updatedAt: Date;
}
