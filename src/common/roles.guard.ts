import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from './enums';
import { ROLES_KEY } from './roles.decorator';

/** guard عام: يتأكد من دور الـ user كان فما @Roles(...) على الـ route */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    // كان ما فماش @Roles، الـ route مفتوحة لأي user متصل
    if (!required || required.length === 0) return true;

    const { user } = context.switchToHttp().getRequest();
    // كان الدور متاع الـ user موش من الأدوار المطلوبة => 403 Forbidden
    if (!user || !required.includes(user.role)) {
      throw new ForbiddenException('Accès refusé : droits insuffisants');
    }
    return true;
  }
}
