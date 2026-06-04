import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { LeaveRequestStatus, LeaveType } from '../entities/leave-request.entity';

export class UpdateLeaveRequestDto {
  @ApiPropertyOptional({ description: 'Start date of leave' })
  @IsOptional()
  startDate?: Date;

  @ApiPropertyOptional({ description: 'End date of leave' })
  @IsOptional()
  endDate?: Date;

  @ApiPropertyOptional({ description: 'Type of leave', enum: LeaveType })
  @IsOptional()
  @IsEnum(LeaveType)
  leaveType?: LeaveType;

  @ApiPropertyOptional({ description: 'Reason for leave' })
  @IsOptional()
  @IsString()
  reason?: string;

  @ApiPropertyOptional({ description: 'Leave request status', enum: LeaveRequestStatus })
  @IsOptional()
  @IsEnum(LeaveRequestStatus)
  status?: LeaveRequestStatus;
}
