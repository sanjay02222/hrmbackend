import { IsString, IsBoolean, IsOptional, MinLength, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCredentialsDto {
  @ApiProperty({ description: 'New password for the employee', example: 'newPassword123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'New email for the employee', required: false, example: 'employee@example.com' })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'Whether the employee must change password on next login', required: false })
  @IsBoolean()
  @IsOptional()
  mustChangePassword?: boolean;

  // Frontend Fallback Properties
  @IsString() @IsOptional() employeeId?: string;
  @IsString() @IsOptional() employeeUuid?: string;
  @IsString() @IsOptional() loginId?: string;
  @IsString() @IsOptional() username?: string;
  @IsString() @IsOptional() employeeCode?: string;
  @IsString() @IsOptional() temporaryPassword?: string;
  @IsBoolean() @IsOptional() requirePasswordChange?: boolean;
  @IsBoolean() @IsOptional() forcePasswordChange?: boolean;
  @IsString() @IsOptional() currentPassword?: string;
  @IsString() @IsOptional() oldPassword?: string;
  @IsString() @IsOptional() newPassword?: string;
  @IsString() @IsOptional() confirmPassword?: string;
}
