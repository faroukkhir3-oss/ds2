import { SetMetadata } from '@nestjs/common';

// الـ route اللي عليها @Public() ما تحتاجش token (مثلا login و register)
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
