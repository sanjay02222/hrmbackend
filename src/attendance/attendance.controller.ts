import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Request,
  BadRequestException,
  InternalServerErrorException,
  ForbiddenException,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from "@nestjs/swagger";
import { AttendanceService } from "./attendance.service";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { Attendance } from "./entities/attendance.entity";

@ApiTags("attendance")
@Controller("attendance")
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @ApiOperation({ summary: "Create attendance record" })
  @ApiResponse({
    status: 201,
    description: "Attendance created successfully",
    type: Attendance,
  })
  async create(
    @Body() createAttendanceDto: CreateAttendanceDto,
  ): Promise<Attendance> {
    try {
      return await this.attendanceService.create(createAttendanceDto);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get()
  @ApiOperation({ summary: "Get all attendance records" })
  @ApiResponse({
    status: 200,
    description: "List of all attendance records",
    type: [Attendance],
  })
  async findAll(): Promise<Attendance[]> {
    return this.attendanceService.findAll();
  }

  @Get("report")
  @ApiOperation({ summary: "Get attendance report" })
  @ApiQuery({
    name: "dateFilter",
    enum: ["daily", "weekly", "monthly", "custom"],
    required: false,
  })
  @ApiQuery({ name: "employeeId", required: false })
  @ApiQuery({ name: "startDate", required: false })
  @ApiQuery({ name: "endDate", required: false })
  @ApiResponse({
    status: 200,
    description: "Attendance report with statistics",
  })
  @ApiQuery({ name: "branch", required: false })
  async getReport(
    @Query("dateFilter") dateFilter: string = "daily",
    @Query("employeeId") employeeId?: string,
    @Query("startDate") startDate?: string,
    @Query("endDate") endDate?: string,
    @Query("branch") branch?: string,
  ): Promise<any> {
    try {
      return await this.attendanceService.getAttendanceReport(dateFilter, employeeId, startDate, endDate, branch);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  @Get("employee/:employeeId")
  @ApiOperation({ summary: "Get attendance by employee" })
  @ApiQuery({ name: "startDate", required: false })
  @ApiQuery({ name: "endDate", required: false })
  @ApiResponse({
    status: 200,
    description: "Employee attendance records",
    type: [Attendance],
  })
  async findByEmployee(
    @Param("employeeId") employeeId: string,
    @Query("startDate") startDate?: string,
    @Query("endDate") endDate?: string,
  ): Promise<Attendance[]> {
    return this.attendanceService.findByEmployee(employeeId, startDate, endDate);
  }

  @Post("check-in/:employeeId")
  @ApiOperation({ summary: "Check in employee" })
  @ApiResponse({
    status: 201,
    description: "Check-in successful",
    type: Attendance,
  })
  async checkIn(
    @Param("employeeId") employeeId: string,
    @Request() req: any,
  ): Promise<Attendance> {
    try {
      const ipAddress = req.ip || req.connection?.remoteAddress;
      return await this.attendanceService.checkIn(employeeId, ipAddress, req);
    } catch (error) {
      if (error instanceof ForbiddenException) throw error;
      throw new BadRequestException(error.message);
    }
  }

  @Post("check-out/:attendanceId")
  @ApiOperation({ summary: "Check out employee" })
  @ApiResponse({
    status: 200,
    description: "Check-out successful",
    type: Attendance,
  })
  async checkOut(
    @Param("attendanceId") attendanceId: string,
  ): Promise<Attendance> {
    try {
      return await this.attendanceService.checkOut(attendanceId);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(":id")
  @ApiOperation({ summary: "Get attendance by ID" })
  @ApiResponse({
    status: 200,
    description: "Attendance record found",
    type: Attendance,
  })
  async findOne(@Param("id") id: string): Promise<Attendance> {
    return this.attendanceService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update attendance record" })
  @ApiResponse({
    status: 200,
    description: "Attendance updated successfully",
    type: Attendance,
  })
  async update(
    @Param("id") id: string,
    @Body() updateAttendanceDto: UpdateAttendanceDto,
  ): Promise<Attendance> {
    return this.attendanceService.update(id, updateAttendanceDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete attendance record" })
  @ApiResponse({ status: 200, description: "Attendance deleted successfully" })
  async remove(@Param("id") id: string): Promise<void> {
    return this.attendanceService.remove(id);
  }
}
