import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('popups')
export class Popup {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }

  @Column({ default: false })
  status: boolean;

  @Column({ nullable: true })
  title: string;

  @Column({ default: 'mixed' })
  type: string;

  @Column({ nullable: true, type: 'text' })
  textContent: string;

  @Column({ nullable: true, type: 'text' })
  imageUrl: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
