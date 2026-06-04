import { LeaveRequestsService } from "./leave-requests.service";
import { CreateLeaveRequestDto } from "./dto/create-leave-request.dto";
import { UpdateLeaveRequestDto } from "./dto/update-leave-request.dto";
import { LeaveRequest, LeaveRequestStatus } from "./entities/leave-request.entity";
export declare class LeaveRequestsController {
    private readonly leaveRequestsService;
    constructor(leaveRequestsService: LeaveRequestsService);
    create(createLeaveRequestDto: CreateLeaveRequestDto): Promise<LeaveRequest>;
    findAll(): Promise<LeaveRequest[]>;
    getStats(employeeId?: string): Promise<any>;
    findByStatus(status: LeaveRequestStatus): Promise<LeaveRequest[]>;
    findByEmployee(employeeId: string): Promise<LeaveRequest[]>;
    approve(id: string, approvedBy: string, approvalRemarks?: string): Promise<LeaveRequest>;
    reject(id: string, rejectionRemarks: string, approvedBy: string): Promise<LeaveRequest>;
    findOne(id: string): Promise<LeaveRequest>;
    update(id: string, updateLeaveRequestDto: UpdateLeaveRequestDto): Promise<LeaveRequest>;
    remove(id: string): Promise<void>;
}
