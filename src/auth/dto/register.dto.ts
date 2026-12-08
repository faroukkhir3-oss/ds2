import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '../../common/enums';

export class RegisterDto {
  // لازم email صحيح
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  // الـ password على الأقل 6 حروف
  @MinLength(6)
  password: string;

  // اختياري: par défaut يكون TECH. ADMIN كان الـ admin اللي يعمل الطلب
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
