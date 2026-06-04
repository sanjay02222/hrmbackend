import {
  IsString,
  IsEmail,
  IsOptional,
  IsEnum,
  IsNumber,
  MaxLength,
  Min,
  Max,
  IsDateString,
  MinLength,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @IsString()
  @MaxLength(100)
  employeeId: string;

  @IsString()
  @MaxLength(100)
  name: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(100)
  email?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  phone?: string;

  @IsString()
  @MaxLength(50)
  department: string;

  @IsString()
  @MaxLength(50)
  branch: string;

  @IsString()
  @IsOptional()
  address?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @ApiPropertyOptional({ description: 'Employee salary', example: 50000 })
  salary?: number;

  @IsString()
  @MinLength(6)
  @IsOptional()
  @ApiPropertyOptional({ description: 'Employee password', example: 'password123' })
  password?: string;

  @IsString()
  @IsOptional()
  photo?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  status?: string;

  @IsDateString()
  @IsOptional()
  joinDate?: string;
}
