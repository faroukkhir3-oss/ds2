import {
  Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn,
} from 'typeorm';
import { Device } from '../devices/device.entity';
import { SparePart } from '../parts/spare-part.entity';
import { User } from '../users/user.entity';

// جدول التدخلات / بطاقات الإصلاح (interventions)
@Entity('interventions')
export class Intervention {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column({ type: 'text' })
  description: string;

  // مرتبطة بجهاز واحد (كان الجهاز يتفسخ، التدخلات متاعو تتفسخ)
  @ManyToOne(() => Device, (device) => device.interventions, { nullable: false, onDelete: 'CASCADE' })
  device: Device;

  // يعملها تقني واحد (User)
  @ManyToOne(() => User, (user) => user.interventions, { nullable: false })
  technician: User;

  // تستعمل برشا قطع غيار (Many-to-Many) والـ JoinTable يخلق الجدول الوسيط
  @ManyToMany(() => SparePart, (part) => part.interventions)
  @JoinTable({ name: 'intervention_parts' })
  parts: SparePart[];
}
