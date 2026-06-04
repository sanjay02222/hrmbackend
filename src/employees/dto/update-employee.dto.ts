import {
  IsString,
  IsEmail,
  IsOptional,
  IsNumber,
  MaxLength,
  Min,
  Max,
} from 'class-validator';
import { PartialType } from '@nestjs/swagger';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateEmployeeDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  @ApiPropertyOptional({ description: 'Employee ID' })
  employeeId?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  @ApiPropertyOptional({ description: 'Employee full name' })
  name?: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(100)
  @ApiPropertyOptional({ description: 'Employee email address' })
  email?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  @ApiPropertyOptional({ description: 'Employee phone number' })
  phone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  @ApiPropertyOptional({ description: 'Department name' })
  department?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  @ApiPropertyOptional({ description: 'Branch name' })
  branch?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Employee address' })
  address?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999)
  @ApiPropertyOptional({ description: 'Employee salary' })
  salary?: number;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Employee photo URL or base64' })
  photo?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  @ApiPropertyOptional({ description: 'Employee status' })
  status?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ description: 'Employee join date' })
  joinDate?: string;
}
