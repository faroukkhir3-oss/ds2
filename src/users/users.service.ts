import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Role } from '../common/enums';
import { User } from './user.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  /** كي يبدا التطبيق: كان ما فماش حتى ADMIN، نعملو أول admin (seed) من الـ .env */
  async onModuleInit() {
    const adminExists = await this.repo.exist({ where: { role: Role.ADMIN } });
    if (adminExists) return;

    const email = this.config.get<string>('SEED_ADMIN_EMAIL', 'admin@repair.com');
    const username = this.config.get<string>('SEED_ADMIN_USERNAME', 'admin');
    const password = this.config.get<string>('SEED_ADMIN_PASSWORD', 'Admin123!');

    await this.create({ email, username, password, role: Role.ADMIN });
    this.logger.log(`Admin initial créé : ${email}`);
  }

  async create(data: { email: string; username: string; password: string; role: Role }) {
    // نعملو hash للـ password بـ bcrypt قبل ما نخزنوه (عمرنا ما نخزنوه عادي)
    const hash = await bcrypt.hash(data.password, 10);
    const user = this.repo.create({ ...data, password: hash });
    const saved = await this.repo.save(user);
    // نرجعو الـ user من غير الـ password
    const { password, ...safe } = saved;
    return safe;
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  /** نجيبو الـ user مع الـ hash متاع الـ password (نستعملوها برك في الـ login) */
  findByEmailWithPassword(email: string) {
    return this.repo
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  async findById(id: number) {
    const user = await this.repo.findOne({ where: { id } });
    // كان الـ user ما لقيناهش => 404
    if (!user) throw new NotFoundException('Utilisateur introuvable');
    return user;
  }
}
