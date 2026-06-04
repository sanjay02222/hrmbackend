import { Repository } from "typeorm";
import { Attendance } from "./entities/attendance.entity";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { GlobalSettingsService } from "../global-settings/global-settings.service";
import { IpSettingsService } from "../ip-settings/ip-settings.service";
export declare class AttendanceService {
    private attendanceRepository;
    private settingsService;
    private ipSettingsService;
    constructor(attendanceRepository: Repository<Attendance>, settingsService: GlobalSettingsService, ipSettingsService: IpSettingsService);
    create(createAttendanceDto: CreateAttendanceDto): Promise<Attendance>;
    findAll(): Promise<Attendance[]>;
    findByEmployee(employeeId: string, startDate?: string, endDate?: string): Promise<Attendance[]>;
    findByDateRange(startDate: Date, endDate: Date): Promise<Attendance[]>;
    findOne(id: string): Promise<Attendance>;
    update(id: string, updateAttendanceDto: UpdateAttendanceDto): Promise<Attendance>;
    remove(id: string): Promise<void>;
    getAttendanceReport(dateFilter: string, employeeId?: string, customStartDate?: string, customEndDate?: string, branch?: string): Promise<any>;
    checkIn(employeeId: string, ipAddress?: string, request?: any): Promise<Attendance>;
    checkOut(attendanceId: string): Promise<Attendance>;
}
