import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { IS_PUBLIC_KEY } from './public.decorator';

/** guard عام: كل route تحتاج JWT صحيح، كان اللي عليها @Public() */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    // كان الـ route public نخليوها تدخل بلا token
    if (isPublic) return true;
    // وإلا نتأكدو من الـ token

    return super.canActivate(context);
  }
}

/** guard اختياري: كان فما token صحيح نعمرو req.user، وإلا null من غير ما نرجعو erreur */
@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(_err: any, user: any) {
    return user || null;
  }
}
