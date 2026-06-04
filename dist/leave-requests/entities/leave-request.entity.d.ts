import { Employee } from '../../employees/entities/employee.entity';
export declare enum LeaveRequestStatus {
    PENDING = "Pending",
    APPROVED = "Approved",
    REJECTED = "Rejected"
}
export declare enum LeaveType {
    SICK = "Sick Leave",
    CASUAL = "Casual Leave",
    ANNUAL = "Annual Leave",
    EMERGENCY = "Emergency Leave"
}
export declare class LeaveRequest {
    id: string;
    generateId(): void;
    employee: Employee;
    startDate: Date;
    endDate: Date;
    leaveType: LeaveType;
    reason: string;
    status: LeaveRequestStatus;
    rejectionRemarks: string;
    approvalRemarks: string;
    approvedBy: string;
    approvedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}
