import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
  UseInterceptors,
  HttpStatus,
  HttpCode,
  Req,
  UseGuards,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBody,
} from "@nestjs/swagger";
import { EmployeesService } from "./employees.service";
import { CreateEmployeeDto } from "./dto/create-employee.dto";
import { UpdateEmployeeDto } from "./dto/update-employee.dto";
import { Employee } from "./entities/employee.entity";
import { UpdateCredentialsDto } from "./dto/update-credentials.dto";
import { JwtCookieGuard } from "../auth/guards/jwt-cookie.guard";
import {
  removeStoredUpload,
  saveProfileImageFromUpload,
} from "../upload/save-profile-image.helper";

@ApiTags("employees")
@Controller("employees")
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  @ApiOperation({ summary: "Create a new employee" })
  @ApiResponse({
    status: 201,
    description: "Employee created successfully",
    type: Employee,
  })
  @ApiResponse({ status: 400, description: "Bad Request" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async create(
    @Body() createEmployeeDto: CreateEmployeeDto,
  ): Promise<Employee> {
    return this.employeesService.create(createEmployeeDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all employees" })
  @ApiResponse({
    status: 200,
    description: "List of all employees",
    type: [Employee],
  })
  async findAll(): Promise<Employee[]> {
    return this.employeesService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get employee by ID" })
  @ApiResponse({ status: 200, description: "Employee found", type: Employee })
  @ApiResponse({ status: 404, description: "Employee not found" })
  async findOne(@Param("id") id: string): Promise<Employee> {
    return this.employeesService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update employee information" })
  @ApiResponse({
    status: 200,
    description: "Employee updated successfully",
    type: Employee,
  })
  @ApiResponse({ status: 404, description: "Employee not found" })
  async update(
    @Param("id") id: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    return this.employeesService.update(id, updateEmployeeDto);
  }

  @Patch(":id/photo")
  @ApiOperation({ summary: "Update employee photo" })
  @ApiConsumes("multipart/form-data")
  @ApiResponse({ status: 200, description: "Photo updated successfully" })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        photo: {
          type: "string",
          format: "binary",
        },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor("photo", {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  @HttpCode(HttpStatus.OK)
  async updatePhoto(
    @Param("id") id: string,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<{ message: string; photoUrl: string }> {
    const existing = await this.employeesService.findOne(id);
    if (!existing) {
      throw new NotFoundException("Employee not found");
    }
    const publicUrl = await saveProfileImageFromUpload(file, "employees");
    removeStoredUpload(existing.photo);
    await this.employeesService.updatePhoto(id, publicUrl);
    return {
      message: "Photo updated successfully",
      photoUrl: publicUrl,
    };
  }

  @Patch(":id/credentials")
  @ApiOperation({ summary: "Update employee credentials (Admin)" })
  @ApiResponse({ status: 200, description: "Credentials updated" })
  @ApiBody({ type: UpdateCredentialsDto })
  async updateCredentials(
    @Param("id") id: string,
    @Body() credentialsDto: UpdateCredentialsDto,
  ): Promise<Employee> {
    return this.employeesService.updateCredentials(id, credentialsDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete employee" })
  @ApiResponse({ status: 200, description: "Employee deleted successfully" })
  @ApiResponse({ status: 404, description: "Employee not found" })
  async remove(@Param("id") id: string): Promise<void> {
    return this.employeesService.remove(id);
  }

  @Delete(":id/superadmin")
  @UseGuards(JwtCookieGuard)
  @ApiOperation({ summary: "Delete employee (Super Admin only)" })
  @ApiResponse({ status: 200, description: "Employee deleted successfully" })
  @ApiResponse({ status: 403, description: "Forbidden" })
  async removeBySuperAdmin(@Param("id") id: string, @Req() req: any): Promise<void> {
    if (req?.user?.role !== "superadmin") {
      throw new ForbiddenException("Only Super Admin can delete employees.");
    }
    return this.employeesService.remove(id);
  }

  @Get(":id/attendance-stats")
  @ApiOperation({ summary: "Get employee attendance statistics" })
  @ApiResponse({ status: 200, description: "Attendance statistics" })
  async getAttendanceStats(@Param("id") id: string): Promise<any> {
    return this.employeesService.getAttendanceStats(id);
  }
}
