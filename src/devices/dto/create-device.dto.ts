import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DeviceGrade } from '../../common/enums';

export class CreateDeviceDto {
  @IsString()
  @IsNotEmpty()
  serialNumber: string;

  @IsString()
  @IsNotEmpty()
  brand: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsOptional()
  @IsEnum(DeviceGrade)
  grade?: DeviceGrade;
}
