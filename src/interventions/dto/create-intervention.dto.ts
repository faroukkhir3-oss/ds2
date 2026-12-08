import { Type } from 'class-transformer';
import {
  ArrayMinSize, IsArray, IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, Min,
  ValidateNested,
} from 'class-validator';

// قطعة مستعملة: الـ id والكمية (par défaut 1)
export class UsedPartDto {
  @IsInt()
  partId: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity: number = 1;
}

// بيانات إنشاء intervention: الجهاز والوصف وقائمة القطع
export class CreateInterventionDto {
  @IsInt()
  deviceId: number;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => UsedPartDto)
  parts?: UsedPartDto[];
}
