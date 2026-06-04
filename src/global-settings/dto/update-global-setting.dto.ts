import { IsString, IsNumber, IsOptional, IsBoolean, Min, IsArray } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateGlobalSettingDto {
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Check-in time (HH:mm)', example: '10:15' })
  checkInTime?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Check-out time (HH:mm)', example: '17:15' })
  checkOutTime?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @ApiPropertyOptional({ description: 'Number of late arrivals before salary cut' })
  lateCountForSalaryCut?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @ApiPropertyOptional({ description: 'Number of days to cut from salary' })
  salaryCutDays?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @ApiPropertyOptional({ description: 'Number of overtime days for bonus' })
  overtimeCountForBonus?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @ApiPropertyOptional({ description: 'Bonus amount for overtime' })
  overtimeBonusAmount?: number;

  @IsBoolean()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Whether these settings are active' })
  isActive?: boolean;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  @ApiPropertyOptional({ description: 'Days of the week off', example: ['Saturday'] })
  weekOffs?: string[];
}
