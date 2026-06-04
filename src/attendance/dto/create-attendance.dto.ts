import { IsString, IsOptional, IsDate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttendanceDto {
  @ApiProperty({ description: 'Employee ID' })
  @IsString()
  employeeId: string;

  @ApiProperty({ description: 'Date of attendance' })
  @IsDate()
  date: Date;

  @ApiProperty({ description: 'Check-in time' })
  @IsString()
  checkInTime: string;

  @ApiProperty({ description: 'Check-out time', required: false })
  @IsOptional()
  @IsString()
  checkOutTime?: string;

  @ApiProperty({ description: 'Status (Present/Absent)', required: false })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ description: 'IP address', required: false })
  @IsOptional()
  @IsString()
  ipAddress?: string;
}
