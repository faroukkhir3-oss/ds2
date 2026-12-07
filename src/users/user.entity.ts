import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '../common/enums';
import { Intervention } from '../interventions/intervention.entity';

// جدول المستخدمين (users)
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  // الـ email لازم يكون unique (ما يتعاودش)
  @Column({ unique: true })
  email: string;

  // select:false => الـ password عمرو ما يرجع في الـ response
  // (مخزّن hashed بـ bcrypt)
  @Column({ select: false })
  password: string;

  @Column()
  username: string;

  @Column({ type: 'enum', enum: Role, default: Role.TECH })
  role: Role;

  // الـ user (التقني) تنجم يعمل برشا interventions
  @OneToMany(() => Intervention, (intervention) => intervention.technician)
  interventions: Intervention[];
}
