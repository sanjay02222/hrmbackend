import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePopupDto {
  @IsBoolean()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Whether the popup is active' })
  status?: boolean;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Title of the popup' })
  title?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Type of the popup' })
  type?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Text content of the popup' })
  textContent?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Text content of the popup (snake_case alias)' })
  text_content?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Image URL for the popup' })
  imageUrl?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Image URL for the popup (snake_case alias)' })
  image_url?: string;
}
