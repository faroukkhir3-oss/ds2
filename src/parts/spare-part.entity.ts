import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Intervention } from '../interventions/intervention.entity';

// جدول قطع الغيار (spare_parts)
@Entity('spare_parts')
export class SparePart {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // الكمية الموجودة في الستوك
  @Column({ type: 'int', default: 0 })
  stock: number;

  // الـ decimal يرجع string من MySQL، لذلك نحولوه لـ number
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: { to: (v: number) => v, from: (v: string) => parseFloat(v) },
  })
  price: number;

  @ManyToMany(() => Intervention, (intervention) => intervention.parts)
  interventions: Intervention[];
}
