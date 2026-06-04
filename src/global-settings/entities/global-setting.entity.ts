import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('global_settings')
export class GlobalSetting {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }

  @Column({ default: '10:15' })
  checkInTime: string;

  @Column({ default: '17:15' })
  checkOutTime: string;

  @Column({ default: 4 })
  lateCountForSalaryCut: number;

  @Column({ default: 1 })
  salaryCutDays: number;

  @Column({ default: 4 })
  overtimeCountForBonus: number;

  @Column({ default: 100 })
  overtimeBonusAmount: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'simple-array', default: 'Saturday' })
  weekOffs: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
