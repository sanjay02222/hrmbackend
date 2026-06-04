import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { LeaveRequestsService } from "./leave-requests.service";
import { CreateLeaveRequestDto } from "./dto/create-leave-request.dto";
import { UpdateLeaveRequestDto } from "./dto/update-leave-request.dto";
import {
  LeaveRequest,
  LeaveRequestStatus,
} from "./entities/leave-request.entity";

@ApiTags("leave-requests")
@Controller("leave-requests")
export class LeaveRequestsController {
  constructor(private readonly leaveRequestsService: LeaveRequestsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new leave request" })
  @ApiResponse({
    status: 201,
    description: "Leave request created successfully",
    type: LeaveRequest,
  })
  async create(
    @Body() createLeaveRequestDto: CreateLeaveRequestDto,
  ): Promise<LeaveRequest> {
    return this.leaveRequestsService.create(createLeaveRequestDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all leave requests" })
  @ApiResponse({
    status: 200,
    description: "List of all leave requests",
    type: [LeaveRequest],
  })
  async findAll(): Promise<LeaveRequest[]> {
    return this.leaveRequestsService.findAll();
  }

  @Get("stats")
  @ApiOperation({ summary: "Get leave request statistics" })
  @ApiResponse({ status: 200, description: "Leave request statistics" })
  async getStats(@Query("employeeId") employeeId?: string): Promise<any> {
    return this.leaveRequestsService.getLeaveStats(employeeId);
  }

  @Get("status/:status")
  @ApiOperation({ summary: "Get leave requests by status" })
  @ApiResponse({
    status: 200,
    description: "Leave requests by status",
    type: [LeaveRequest],
  })
  async findByStatus(
    @Param("status") status: LeaveRequestStatus,
  ): Promise<LeaveRequest[]> {
    return this.leaveRequestsService.findByStatus(status);
  }

  @Get("employee/:employeeId")
  @ApiOperation({ summary: "Get leave requests by employee" })
  @ApiResponse({
    status: 200,
    description: "Employee leave requests",
    type: [LeaveRequest],
  })
  async findByEmployee(
    @Param("employeeId") employeeId: string,
  ): Promise<LeaveRequest[]> {
    return this.leaveRequestsService.findByEmployee(employeeId);
  }

  @Post(":id/approve")
  @ApiOperation({ summary: "Approve leave request" })
  @ApiResponse({
    status: 200,
    description: "Leave request approved",
    type: LeaveRequest,
  })
  async approve(
    @Param("id") id: string,
    @Body("approvedBy") approvedBy: string,
    @Body("approvalRemarks") approvalRemarks?: string,
  ): Promise<LeaveRequest> {
    return this.leaveRequestsService.approve(id, approvedBy, approvalRemarks);
  }

  @Post(":id/reject")
  @ApiOperation({ summary: "Reject leave request" })
  @ApiResponse({
    status: 200,
    description: "Leave request rejected",
    type: LeaveRequest,
  })
  async reject(
    @Param("id") id: string,
    @Body("rejectionRemarks") rejectionRemarks: string,
    @Body("approvedBy") approvedBy: string,
  ): Promise<LeaveRequest> {
    return this.leaveRequestsService.reject(id, rejectionRemarks, approvedBy);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get leave request by ID" })
  @ApiResponse({
    status: 200,
    description: "Leave request found",
    type: LeaveRequest,
  })
  async findOne(@Param("id") id: string): Promise<LeaveRequest> {
    return this.leaveRequestsService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update leave request" })
  @ApiResponse({
    status: 200,
    description: "Leave request updated",
    type: LeaveRequest,
  })
  async update(
    @Param("id") id: string,
    @Body() updateLeaveRequestDto: UpdateLeaveRequestDto,
  ): Promise<LeaveRequest> {
    return this.leaveRequestsService.update(id, updateLeaveRequestDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete leave request" })
  @ApiResponse({ status: 200, description: "Leave request deleted" })
  async remove(@Param("id") id: string): Promise<void> {
    return this.leaveRequestsService.remove(id);
  }
}
