import { EmployeesService } from "./employees.service";
import { CreateEmployeeDto } from "./dto/create-employee.dto";
import { UpdateEmployeeDto } from "./dto/update-employee.dto";
import { Employee } from "./entities/employee.entity";
import { UpdateCredentialsDto } from "./dto/update-credentials.dto";
export declare class EmployeesController {
    private readonly employeesService;
    constructor(employeesService: EmployeesService);
    create(createEmployeeDto: CreateEmployeeDto): Promise<Employee>;
    findAll(): Promise<Employee[]>;
    findOne(id: string): Promise<Employee>;
    update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<Employee>;
    updatePhoto(id: string, file?: Express.Multer.File): Promise<{
        message: string;
        photoUrl: string;
    }>;
    updateCredentials(id: string, credentialsDto: UpdateCredentialsDto): Promise<Employee>;
    remove(id: string): Promise<void>;
    removeBySuperAdmin(id: string, req: any): Promise<void>;
    getAttendanceStats(id: string): Promise<any>;
}
