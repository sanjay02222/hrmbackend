import { IsString, IsBoolean, IsOptional, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateIpSettingDto {
  @ApiProperty({ description: 'Is IP restriction enabled' })
  @IsBoolean()
  enabled: boolean;

  @ApiProperty({ description: 'Array of allowed IP addresses', type: [String] })
  @IsArray()
  @IsString({ each: true })
  allowedIPs: string[];

  @ApiProperty({ description: 'Office network CIDR', required: false })
  @IsOptional()
  @IsString()
  officeNetwork?: string;

  @ApiProperty({ description: 'Description', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Is setting active' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
