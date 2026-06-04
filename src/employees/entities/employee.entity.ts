import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Attendance } from '../../attendance/entities/attendance.entity';
import { LeaveRequest } from '../../leave-requests/entities/leave-request.entity';

@Entity('employees')
export class Employee {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }

  @Column({ unique: true })
  employeeId: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column()
  department: string;

  @Column({ default: "Kathmandu" })
  branch: string;

  @Column({ nullable: true, type: 'text' })
  photo: string;

  @Column({ default: 'Active' })
  status: string;

  @Column({ nullable: true, type: 'text' })
  address: string;

  @Column({ nullable: true })
  joinDate: Date;

  @Column({ nullable: true, type: 'decimal', precision: 10, scale: 2 })
  salary: number;

  @Column({ nullable: true })
  password?: string;

  @Column({ default: true })
  mustChangePassword: boolean;

  @OneToMany(() => Attendance, (attendance) => attendance.employee)
  attendances: Attendance[];

  @OneToMany(() => LeaveRequest, (leaveRequest) => leaveRequest.employee)
  leaveRequests: LeaveRequest[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
