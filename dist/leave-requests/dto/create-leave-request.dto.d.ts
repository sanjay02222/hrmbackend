import { LeaveType } from '../entities/leave-request.entity';
export declare class CreateLeaveRequestDto {
    employeeId: string;
    startDate: Date;
    endDate: Date;
    leaveType: LeaveType;
    reason: string;
}
