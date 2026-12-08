import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthUser } from '../common/current-user.decorator';
import { Role } from '../common/enums';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto, requester: AuthUser | null) {
    // كان واحد يحب يعمل ADMIN و هو موش admin متصل => 403
    // (برك admin يخلق admin آخر)
    if (dto.role === Role.ADMIN && requester?.role !== Role.ADMIN) {
      throw new ForbiddenException('Seul un administrateur peut créer un autre administrateur');
    }

    // نتأكدو الـ email موش مستعمل قبل
    if (await this.usersService.findByEmail(dto.email)) {
      throw new ConflictException('Cet email est déjà utilisé');
    }

    return this.usersService.create({
      email: dto.email,
      username: dto.username,
      password: dto.password,
      // كان ما حددش الدور => TECH par défaut
      role: dto.role ?? Role.TECH,
    });
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmailWithPassword(dto.email);
    // نقارنو الـ password المدخل مع الـ hash بـ bcrypt
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // الـ token يحمل: id (sub) و email و الدور
    const payload = { sub: user.id, email: user.email, role: user.role };
    return { access_token: await this.jwtService.signAsync(payload) };
  }
}
