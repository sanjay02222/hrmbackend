import { Repository } from 'typeorm';
import { LeaveRequest, LeaveRequestStatus } from './entities/leave-request.entity';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
export declare class LeaveRequestsService {
    private leaveRequestRepository;
    constructor(leaveRequestRepository: Repository<LeaveRequest>);
    create(createLeaveRequestDto: CreateLeaveRequestDto): Promise<LeaveRequest>;
    findAll(): Promise<LeaveRequest[]>;
    findByEmployee(employeeId: string): Promise<LeaveRequest[]>;
    findByStatus(status: LeaveRequestStatus): Promise<LeaveRequest[]>;
    findOne(id: string): Promise<LeaveRequest>;
    update(id: string, updateLeaveRequestDto: UpdateLeaveRequestDto): Promise<LeaveRequest>;
    approve(id: string, approvedBy: string, approvalRemarks?: string): Promise<LeaveRequest>;
    reject(id: string, rejectionRemarks: string, approvedBy: string): Promise<LeaveRequest>;
    remove(id: string): Promise<void>;
    getLeaveStats(employeeId?: string): Promise<any>;
}
