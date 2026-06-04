import { IsString, IsBoolean, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { NoticeType } from '../entities/notice.entity';

export class CreateNoticeDto {
  @ApiProperty({ description: 'Notice title' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Notice content' })
  @IsString()
  content: string;

  @ApiProperty({ description: 'Notice type', enum: NoticeType })
  @IsEnum(NoticeType)
  type: NoticeType;

  @ApiProperty({ description: 'Is notice active', required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ description: 'Notice priority', required: false })
  @IsOptional()
  @IsNumber()
  priority?: number;

  @ApiProperty({ description: 'Expiry date', required: false })
  @IsOptional()
  expiryDate?: Date;

  @ApiProperty({ description: 'Author', required: false })
  @IsOptional()
  @IsString()
  author?: string;
}
