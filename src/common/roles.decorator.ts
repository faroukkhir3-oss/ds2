import { SetMetadata } from '@nestjs/common';
import { Role } from './enums';

// الـ decorator هذا نحددو بيه شكون الأدوار المسموحلها تدخل للـ route
// مثال: @Roles(Role.ADMIN) => المدير برك
export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
