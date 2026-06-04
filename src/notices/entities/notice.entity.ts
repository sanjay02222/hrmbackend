import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

export enum NoticeType {
  GENERAL = 'General',
  URGENT = 'Urgent',
  HOLIDAY = 'Holiday',
  MAINTENANCE = 'Maintenance',
}

@Entity('notices')
export class Notice {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }

  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({
    type: 'enum',
    enum: NoticeType,
    default: NoticeType.GENERAL,
  })
  type: NoticeType;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  priority: number;

  @Column({ nullable: true, type: 'date' })
  expiryDate: Date;

  @Column({ nullable: true })
  author: string;

  @Column({ nullable: true, type: 'text' })
  photo: string;

  @Column({ nullable: true, type: 'text' })
  attachments: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
