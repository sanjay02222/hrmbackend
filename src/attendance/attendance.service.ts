import { Injectable, ForbiddenException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Attendance } from "./entities/attendance.entity";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { GlobalSettingsService } from "../global-settings/global-settings.service";
import { IpSettingsService } from "../ip-settings/ip-settings.service";

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
    private settingsService: GlobalSettingsService,
    private ipSettingsService: IpSettingsService,
  ) {}

  async create(createAttendanceDto: CreateAttendanceDto): Promise<Attendance> {
    const attendance = this.attendanceRepository.create(createAttendanceDto);
    return this.attendanceRepository.save(attendance);
  }

  async findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find({
      relations: ["employee"],
      order: { date: "DESC", createdAt: "DESC" },
    });
  }

  async findByEmployee(
    employeeId: string,
    startDate?: string,
    endDate?: string,
  ): Promise<Attendance[]> {
    const query = this.attendanceRepository
      .createQueryBuilder("attendance")
      .leftJoinAndSelect("attendance.employee", "employee")
      .where("employee.id = :employeeId", { employeeId });

    if (startDate) {
      query.andWhere("attendance.date >= :startDate", { startDate });
    }

    if (endDate) {
      query.andWhere("attendance.date <= :endDate", { endDate });
    }

    return query.orderBy("attendance.date", "DESC").getMany();
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Attendance[]> {
    return this.attendanceRepository
      .createQueryBuilder("attendance")
      .leftJoinAndSelect("attendance.employee", "employee")
      .where("attendance.date >= :startDate", { startDate })
      .andWhere("attendance.date <= :endDate", { endDate })
      .orderBy("attendance.date", "DESC")
      .addOrderBy("employee.name", "ASC")
      .getMany();
  }

  async findOne(id: string): Promise<Attendance> {
    return this.attendanceRepository.findOne({
      where: { id },
      relations: ["employee"],
    });
  }

  async update(
    id: string,
    updateAttendanceDto: UpdateAttendanceDto,
  ): Promise<Attendance> {
    await this.attendanceRepository.update(id, updateAttendanceDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.attendanceRepository.delete(id);
  }

  async getAttendanceReport(
    dateFilter: string,
    employeeId?: string,
    customStartDate?: string,
    customEndDate?: string,
    branch?: string,
  ): Promise<any> {
    try {
      // Helper to get Nepal Date String (YYYY-MM-DD)
      const getNepalDateStr = (date: Date = new Date()) => {
        return new Intl.DateTimeFormat('en-CA', { 
          timeZone: 'Asia/Kathmandu',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).format(date);
      };

      const todayStr = getNepalDateStr();
      let startStr: string;
      let endStr: string = todayStr;

      if (customStartDate && customEndDate) {
        startStr = customStartDate;
        endStr = customEndDate;
      } else {
        switch (dateFilter) {
          case "daily":
            startStr = todayStr;
            endStr = todayStr;
            break;
          case "weekly":
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            startStr = getNepalDateStr(weekAgo);
            break;
          case "monthly":
            const monthAgo = new Date();
            monthAgo.setDate(monthAgo.getDate() - 30);
            startStr = getNepalDateStr(monthAgo);
            break;
          default:
            startStr = todayStr;
        }
      }

      const query = this.attendanceRepository
        .createQueryBuilder("attendance")
        .leftJoinAndSelect("attendance.employee", "employee")
        .where("attendance.date >= :startStr", { startStr })
        .andWhere("attendance.date <= :endStr", { endStr });

      if (employeeId) {
        query.andWhere("employee.id = :employeeId", { employeeId });
      }

      if (branch) {
        query.andWhere("LOWER(employee.branch) = LOWER(:branch)", { branch });
      }

      const attendances = await query
        .orderBy("attendance.date", "DESC")
        .getMany();

      // Fetch all employees to identify absent ones for daily reports
      let absentEmployees = [];
      if (dateFilter === "daily" || (customStartDate === customEndDate && customStartDate)) {
        const reportDateStr = customStartDate || todayStr;
        
        const employeeWhere: any = { status: "Active" };
        if (branch) {
          employeeWhere.branch = branch;
        }
        const allEmployees = await this.attendanceRepository.manager.find("Employee" as any, { where: employeeWhere }) as any[];
        
        // Fetch approved leave requests for this date
        const leaveRequests = await this.attendanceRepository.manager.find("LeaveRequest" as any, {
          where: {
            status: "Approved",
          }
        }) as any[];

        const presentIds = new Set(attendances.map(a => a.employee?.id));
        
        absentEmployees = allEmployees
          .filter(emp => !presentIds.has(emp.id))
          .map(emp => {
            const isOnLeave = leaveRequests.find(lr => {
              const empIdMatch = lr.employee?.id === emp.id || lr.employeeId === emp.id;
              if (!empIdMatch) return false;
              
              const startStr = lr.startDate instanceof Date ? lr.startDate.toISOString().slice(0,10) : String(lr.startDate || "").slice(0, 10);
              const endStr = lr.endDate instanceof Date ? lr.endDate.toISOString().slice(0,10) : String(lr.endDate || "").slice(0, 10);
              
              return reportDateStr >= startStr && reportDateStr <= endStr;
            });
            return {
              ...emp,
              status: isOnLeave ? "On Leave" : "Absent",
              leaveType: isOnLeave ? isOnLeave.leaveType : null
            };
          });
      }

      const stats = {
        totalPresent: attendances.length,
        present: attendances.filter((a) => a.status === "Present").length,
        absentCount: absentEmployees.filter(e => e.status === "Absent").length,
        onLeaveCount: absentEmployees.filter(e => e.status === "On Leave").length,
        late: attendances.filter((a) => {
          if (!a.checkInTime) return false;
          const [hour, minute] = a.checkInTime.split(":").map(Number);
          // Late if > 10:14
          return hour > 10 || (hour === 10 && minute > 14);
        }).length,
        earlyDeparture: attendances.filter((a) => {
          if (!a.checkOutTime) return false;
          const [hour, minute] = a.checkOutTime.split(":").map(Number);
          // Early if < 16:45 (4:45 PM)
          return hour < 16 || (hour === 16 && minute < 45);
        }).length,
      };

      const branchNames = ["Butwal", "Kathmandu", "Pokhara", "Nepalgunj"];
      const branchStats = branchNames.map(bName => {
        const bAttendances = attendances.filter(a => {
          const b = a.employee?.branch;
          return b && b.trim().toLowerCase() === bName.toLowerCase();
        });
        const bAbsents = absentEmployees.filter(e => {
          const b = e.branch;
          return b && b.trim().toLowerCase() === bName.toLowerCase();
        });

        return {
          branch: bName,
          total: bAttendances.length + bAbsents.length,
          present: bAttendances.filter(a => a.status === "Present").length,
          absent: bAbsents.filter(e => e.status === "Absent").length,
          onLeave: bAbsents.filter(e => e.status === "On Leave").length,
          late: bAttendances.filter(a => {
            if (!a.checkInTime) return false;
            const [h, m] = a.checkInTime.split(":").map(Number);
            return h > 10 || (h === 10 && m > 14);
          }).length,
          early: bAttendances.filter(a => {
            if (!a.checkOutTime) return false;
            const [h, m] = a.checkOutTime.split(":").map(Number);
            return h < 16 || (h === 16 && m < 45);
          }).length,
        };
      });

      return {
        attendances,
        absentEmployees,
        stats: { ...stats, branchStats },
        dateRange: { startDate: startStr, endDate: endStr },
      };
    } catch (error) {
      console.error("Error generating attendance report:", error);
      throw new Error(`Failed to generate attendance report: ${error.message}`);
    }
  }

  async checkIn(employeeId: string, ipAddress?: string, request?: any): Promise<Attendance> {
    try {
      // Find employee first to get their branch
      const employee = await this.attendanceRepository.manager.findOne("Employee" as any, { where: { id: employeeId } }) as any;
      if (!employee) throw new Error("Employee not found");

      // Validate IP restriction if request is available
      if (request) {
        const branch = employee.branch || "Kathmandu";
        const ipCheck = await this.ipSettingsService.validateBranchIpAddress(request, branch);
        if (!ipCheck.valid) {
          throw new ForbiddenException(`Check-in not allowed: ${ipCheck.message}`);
        }
      }
      const now = new Date();
      const nplFormatter = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kathmandu',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      
      // Format: YYYY-MM-DD, HH:mm
      const parts = nplFormatter.formatToParts(now);
      const year = parts.find(p => p.type === 'year').value;
      const month = parts.find(p => p.type === 'month').value;
      const day = parts.find(p => p.type === 'day').value;
      const hour = parts.find(p => p.type === 'hour').value;
      const minute = parts.find(p => p.type === 'minute').value;
      
      const today = `${year}-${month}-${day}`;
      const checkInTime = `${hour}:${minute}`;

      // Check if already checked in today
      const existingAttendance = await this.attendanceRepository.findOne({
        where: {
          employee: { id: employeeId },
          date: today as any,
        },
        relations: ["employee"],
      });

      if (existingAttendance) {
        throw new Error("Already checked in today");
      }

      const attendance = this.attendanceRepository.create({
        employee: { id: employeeId },
        date: today as any,
        checkInTime,
        status: "Present",
        ipAddress,
      });

      return this.attendanceRepository.save(attendance);
    } catch (error) {
      console.error("Error during check-in:", error);
      throw error;
    }
  }

  async checkOut(attendanceId: string): Promise<Attendance> {
    try {
      const attendance = await this.findOne(attendanceId);
      if (!attendance) {
        throw new Error("Attendance record not found");
      }

      if (attendance.checkOutTime) {
        throw new Error("Already checked out");
      }

      const now = new Date();
      const nplFormatter = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const checkOutTime = nplFormatter.format(now);

      // Calculate work hours
      const [checkInHour, checkInMinute] = attendance.checkInTime
        .split(":")
        .map(Number);
      const [checkOutHour, checkOutMinute] = checkOutTime.split(":").map(Number);

      const checkInMinutes = checkInHour * 60 + checkInMinute;
      const checkOutMinutes = checkOutHour * 60 + checkOutMinute;
      const workMinutes = checkOutMinutes - checkInMinutes;
      const workHours = workMinutes / 60;

      await this.attendanceRepository.update(attendanceId, {
        checkOutTime,
        workHours: Math.max(0, workHours),
      });

      return this.findOne(attendanceId);
    } catch (error) {
      console.error("Error during check-out:", error);
      throw error;
    }
  }
}
