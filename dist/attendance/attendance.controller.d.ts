import { AttendanceService } from "./attendance.service";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { Attendance } from "./entities/attendance.entity";
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    create(createAttendanceDto: CreateAttendanceDto): Promise<Attendance>;
    findAll(): Promise<Attendance[]>;
    getReport(dateFilter?: string, employeeId?: string, startDate?: string, endDate?: string, branch?: string): Promise<any>;
    findByEmployee(employeeId: string, startDate?: string, endDate?: string): Promise<Attendance[]>;
    checkIn(employeeId: string, req: any): Promise<Attendance>;
    checkOut(attendanceId: string): Promise<Attendance>;
    findOne(id: string): Promise<Attendance>;
    update(id: string, updateAttendanceDto: UpdateAttendanceDto): Promise<Attendance>;
    remove(id: string): Promise<void>;
}
