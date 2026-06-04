import { IsString, IsNotEmpty, IsOptional, IsBoolean, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateHolidayDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Start date must be in YYYY-MM-DD format' })
  @ApiProperty({ description: 'Start date of the holiday', example: '2026-10-14' })
  startDate: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'End date must be in YYYY-MM-DD format' })
  @ApiProperty({ description: 'End date of the holiday', example: '2026-10-16' })
  endDate: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Title of the holiday', example: 'Dashain' })
  title: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'Description of the holiday', required: false })
  description?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ description: 'Whether the holiday is active', default: true })
  isActive?: boolean;
}
