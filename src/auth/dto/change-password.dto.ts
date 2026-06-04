import { IsString, MinLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ChangePasswordDto {
  @ApiProperty({ description: 'Employee UUID' })
  @IsString()
  employeeId: string;

  @ApiProperty({ description: 'Current password' })
  @IsString()
  currentPassword: string;

  @ApiProperty({ description: 'New password' })
  @IsString()
  @MinLength(6)
  newPassword: string;

  // Frontend Fallback Properties
  @IsString() @IsOptional() employeeUuid?: string;
  @IsString() @IsOptional() loginId?: string;
  @IsString() @IsOptional() username?: string;
  @IsString() @IsOptional() oldPassword?: string;
  @IsString() @IsOptional() confirmPassword?: string;
}
