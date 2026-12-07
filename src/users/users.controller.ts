import { Controller, Get } from '@nestjs/common';
import { AuthUser, CurrentUser } from '../common/current-user.decorator';
import { Role } from '../common/enums';
import { Roles } from '../common/roles.decorator';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // معلومات الـ user المتصل (من الـ token) - مسموحة للـ ADMIN برك
  @Get('profile')
  @Roles(Role.ADMIN)
  getProfile(@CurrentUser() user: AuthUser) {
    return this.usersService.findById(user.id);
  }
}
