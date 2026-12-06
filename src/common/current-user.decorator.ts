import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Role } from './enums';

// المعلومات اللي نخزنوها من الـ token: id و email و role
export interface AuthUser {
  id: number;
  email: string;
  role: Role;
}

// يجيبلنا الـ user المتصل من الـ token (req.user)
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser | null => {
    return ctx.switchToHttp().getRequest().user ?? null;
  },
);
