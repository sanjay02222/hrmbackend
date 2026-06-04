import { LeaveRequestStatus, LeaveType } from '../entities/leave-request.entity';
export declare class UpdateLeaveRequestDto {
    startDate?: Date;
    endDate?: Date;
    leaveType?: LeaveType;
    reason?: string;
    status?: LeaveRequestStatus;
}
