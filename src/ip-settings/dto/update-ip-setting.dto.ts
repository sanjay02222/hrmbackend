import { IsString, IsBoolean, IsOptional, IsArray } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateIpSettingDto {
  @ApiPropertyOptional({ description: 'Is IP restriction enabled' })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiPropertyOptional({ description: 'Array of allowed IP addresses', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allowedIPs?: string[];

  @ApiPropertyOptional({ description: 'Office network CIDR' })
  @IsOptional()
  @IsString()
  officeNetwork?: string;

  @ApiPropertyOptional({ description: 'Description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Is setting active' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
