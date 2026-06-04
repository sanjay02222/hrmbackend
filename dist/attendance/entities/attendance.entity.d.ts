import { Employee } from '../../employees/entities/employee.entity';
export declare class Attendance {
    id: string;
    generateId(): void;
    employee: Employee;
    date: Date;
    checkInTime: string;
    checkOutTime: string;
    status: string;
    ipAddress: string;
    location: string;
    workHours: number;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
