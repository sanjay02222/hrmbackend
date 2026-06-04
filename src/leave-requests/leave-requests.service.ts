import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeaveRequest, LeaveRequestStatus, LeaveType } from './entities/leave-request.entity';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';

@Injectable()
export class LeaveRequestsService {
  constructor(
    @InjectRepository(LeaveRequest)
    private leaveRequestRepository: Repository<LeaveRequest>,
  ) {}

  async create(createLeaveRequestDto: CreateLeaveRequestDto): Promise<LeaveRequest> {
    const { employeeId, ...rest } = createLeaveRequestDto;
    const leaveRequest = this.leaveRequestRepository.create({
      ...rest,
      employee: { id: employeeId } as any,
    });
    return this.leaveRequestRepository.save(leaveRequest);
  }

  async findAll(): Promise<LeaveRequest[]> {
    return this.leaveRequestRepository.find({
      relations: ['employee'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByEmployee(employeeId: string): Promise<LeaveRequest[]> {
    return this.leaveRequestRepository.find({
      where: { employee: { id: employeeId } },
      relations: ['employee'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: LeaveRequestStatus): Promise<LeaveRequest[]> {
    return this.leaveRequestRepository.find({
      where: { status },
      relations: ['employee'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<LeaveRequest> {
    return this.leaveRequestRepository.findOne({
      where: { id },
      relations: ['employee'],
    });
  }

  async update(id: string, updateLeaveRequestDto: UpdateLeaveRequestDto): Promise<LeaveRequest> {
    await this.leaveRequestRepository.update(id, updateLeaveRequestDto);
    return this.findOne(id);
  }

  async approve(id: string, approvedBy: string, approvalRemarks?: string): Promise<LeaveRequest> {
    await this.leaveRequestRepository.update(id, {
      status: LeaveRequestStatus.APPROVED,
      approvedBy,
      approvalRemarks,
      approvedAt: new Date(),
    });
    return this.findOne(id);
  }

  async reject(id: string, rejectionRemarks: string, approvedBy: string): Promise<LeaveRequest> {
    await this.leaveRequestRepository.update(id, {
      status: LeaveRequestStatus.REJECTED,
      rejectionRemarks,
      approvedBy,
      approvedAt: new Date(),
    });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.leaveRequestRepository.delete(id);
  }

  async getLeaveStats(employeeId?: string): Promise<any> {
    const query = this.leaveRequestRepository
      .createQueryBuilder('leaveRequest')
      .leftJoinAndSelect('leaveRequest.employee', 'employee');

    if (employeeId) {
      query.andWhere('employee.id = :employeeId', { employeeId });
    }

    const leaveRequests = await query.getMany();

    const stats = {
      total: leaveRequests.length,
      pending: leaveRequests.filter(lr => lr.status === LeaveRequestStatus.PENDING).length,
      approved: leaveRequests.filter(lr => lr.status === LeaveRequestStatus.APPROVED).length,
      rejected: leaveRequests.filter(lr => lr.status === LeaveRequestStatus.REJECTED).length,
      byType: {
        sick: leaveRequests.filter(lr => lr.leaveType === LeaveType.SICK).length,
        casual: leaveRequests.filter(lr => lr.leaveType === LeaveType.CASUAL).length,
        annual: leaveRequests.filter(lr => lr.leaveType === LeaveType.ANNUAL).length,
        emergency: leaveRequests.filter(lr => lr.leaveType === LeaveType.EMERGENCY).length,
      },
    };

    return stats;
  }
}
