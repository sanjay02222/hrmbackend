import { Repository } from "typeorm";
import { Employee } from "./entities/employee.entity";
import { CreateEmployeeDto } from "./dto/create-employee.dto";
import { UpdateCredentialsDto } from "./dto/update-credentials.dto";
export declare class EmployeesService {
    private employeesRepository;
    constructor(employeesRepository: Repository<Employee>);
    create(createEmployeeDto: CreateEmployeeDto): Promise<Employee>;
    findAll(): Promise<Employee[]>;
    findOne(id: string): Promise<Employee>;
    findByEmployeeId(employeeId: string): Promise<Employee>;
    update(id: string, updateEmployeeDto: any): Promise<Employee>;
    remove(id: string): Promise<void>;
    updatePhoto(id: string, photo: string): Promise<Employee>;
    updateCredentials(id: string, credentialsDto: UpdateCredentialsDto): Promise<Employee>;
    getAttendanceStats(employeeId: string): Promise<any>;
}
