import { IsString, IsBoolean, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { NoticeType } from '../entities/notice.entity';

export class UpdateNoticeDto {
  @ApiPropertyOptional({ description: 'Notice title' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ description: 'Notice content' })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiPropertyOptional({ description: 'Notice type', enum: NoticeType })
  @IsOptional()
  @IsEnum(NoticeType)
  type?: NoticeType;

  @ApiPropertyOptional({ description: 'Is notice active' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Notice priority' })
  @IsOptional()
  @IsNumber()
  priority?: number;

  @ApiPropertyOptional({ description: 'Expiry date' })
  @IsOptional()
  expiryDate?: Date;

  @ApiPropertyOptional({ description: 'Author' })
  @IsOptional()
  @IsString()
  author?: string;

  @ApiPropertyOptional({ description: 'Notice photo URL' })
  @IsOptional()
  @IsString()
  photo?: string;
}
