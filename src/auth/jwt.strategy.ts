import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthUser } from '../common/current-user.decorator';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      // نقراو الـ token من الـ header: Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // الـ token اللي وقتو فات ما نقبلوهش
      ignoreExpiration: false,
      secretOrKey: config.get<string>('JWT_SECRET', 'dev_secret'),
    });
  }

  // اللي نرجعوه هنا يتحط في req.user (الـ id والدور من الـ token)
  validate(payload: { sub: number; email: string; role: any }): AuthUser {
    return { id: payload.sub, email: payload.email, role: payload.role };
  }
}
