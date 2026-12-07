import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { DeviceGrade, DeviceStatus } from '../common/enums';
import { Intervention } from '../interventions/intervention.entity';

// جدول الأجهزة (devices)
@Entity('devices')
export class Device {
  @PrimaryGeneratedColumn()
  id: number;

  // رقم السيريال unique لكل جهاز
  @Column({ unique: true })
  serialNumber: string;

  @Column()
  brand: string;

  @Column()
  model: string;

  // الحالة par défaut: PENDING
  @Column({ type: 'enum', enum: DeviceStatus, default: DeviceStatus.PENDING })
  status: DeviceStatus;

  // الدرجة par défaut: NONE
  @Column({ type: 'enum', enum: DeviceGrade, default: DeviceGrade.NONE })
  grade: DeviceGrade;

  @OneToMany(() => Intervention, (intervention) => intervention.device)
  interventions: Intervention[];
}
