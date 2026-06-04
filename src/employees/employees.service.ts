import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Employee } from "./entities/employee.entity";
import { CreateEmployeeDto } from "./dto/create-employee.dto";
import { UpdateEmployeeDto } from "./dto/update-employee.dto";
import { UpdateCredentialsDto } from "./dto/update-credentials.dto";
import * as bcrypt from "bcryptjs";

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeesRepository: Repository<Employee>,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    // Check if Employee ID already exists
    const existingEmployee = await this.employeesRepository.findOne({
      where: { employeeId: createEmployeeDto.employeeId },
    });

    if (existingEmployee) {
      throw new Error(
        `Employee ID ${createEmployeeDto.employeeId} already exists`,
      );
    }

    // Generate hashed default password
    let password = createEmployeeDto.password;
    if (!password) {
      password = "employee123";
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    // Set default values for optional fields
    const employeeData = {
      ...createEmployeeDto,
      status: createEmployeeDto.status || "Active",
      joinDate: createEmployeeDto.joinDate
        ? new Date(createEmployeeDto.joinDate)
        : new Date(),
      password: hashedPassword,
      mustChangePassword: true,
    };

    const employee = this.employeesRepository.create(employeeData);
    return this.employeesRepository.save(employee);
  }

  async findAll(): Promise<Employee[]> {
    return this.employeesRepository.find({
      order: { createdAt: "DESC" },
    });
  }

  async findOne(id: string): Promise<Employee> {
    return this.employeesRepository.findOne({
      where: { id },
      relations: ["attendances", "leaveRequests"],
    });
  }

  async findByEmployeeId(employeeId: string): Promise<Employee> {
    return this.employeesRepository.findOne({
      where: { employeeId },
    });
  }

  async update(
    id: string,
    updateEmployeeDto: any,
  ): Promise<Employee> {
    // Aggressively sanitize all fields to prevent base64 and blob strings from being saved
    if (updateEmployeeDto && typeof updateEmployeeDto === 'object') {
      Object.keys(updateEmployeeDto).forEach((key) => {
        if (typeof updateEmployeeDto[key] === 'string') {
          const val = updateEmployeeDto[key].trim();
          if (val.startsWith('data:image') || val.startsWith('blob:')) {
            delete updateEmployeeDto[key];
          }
        }
      });
    }
    await this.employeesRepository.update(id, updateEmployeeDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.employeesRepository.delete(id);
  }

  async updatePhoto(id: string, photo: string): Promise<Employee> {
    await this.employeesRepository.update(id, { photo });
    return this.findOne(id);
  }

  async updateCredentials(id: string, credentialsDto: UpdateCredentialsDto): Promise<Employee> {
    const hashedPassword = await bcrypt.hash(credentialsDto.password, 10);
    const updateData: any = {
      password: hashedPassword,
      mustChangePassword: credentialsDto.mustChangePassword ?? true,
    };

    if (credentialsDto.email) {
      updateData.email = credentialsDto.email;
    }

    await this.employeesRepository.update(id, updateData);
    return this.findOne(id);
  }

  async getAttendanceStats(employeeId: string): Promise<any> {
    const employee = await this.findByEmployeeId(employeeId);
    if (!employee) {
      return null;
    }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const attendances = await this.employeesRepository
      .createQueryBuilder("employee")
      .leftJoinAndSelect("employee.attendances", "attendance")
      .where("employee.id = :id", { id: employee.id })
      .andWhere("attendance.date >= :thirtyDaysAgo", { thirtyDaysAgo })
      .getRawMany();

    const presentDays = attendances.filter(
      (att: any) => att.attendance_status === "Present",
    ).length;

    const absentDays = attendances.filter(
      (att: any) => att.attendance_status === "Absent",
    ).length;

    const attendanceRate =
      attendances.length > 0
        ? Math.round((presentDays / attendances.length) * 100)
        : 0;

    return {
      totalDays: attendances.length,
      presentDays,
      absentDays,
      attendanceRate,
    };
  }
}
