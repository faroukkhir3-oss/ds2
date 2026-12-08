import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AuthUser, CurrentUser } from '../common/current-user.decorator';
import { OptionalJwtAuthGuard } from '../common/jwt-auth.guard';
import { Public } from '../common/public.decorator';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // route public، أما كان فما token نقراوه (باش admin يقدر يخلق admin آخر)
  @Public()
  @UseGuards(OptionalJwtAuthGuard)
  @Post('register')
  register(@Body() dto: RegisterDto, @CurrentUser() requester: AuthUser | null) {
    return this.authService.register(dto, requester);
  }

  // تسجيل الدخول: نرجعو access_token
  @Public()
  @HttpCode(200)
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
