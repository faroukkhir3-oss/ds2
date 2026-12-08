import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Role } from '../common/enums';
import { Roles } from '../common/roles.decorator';
import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';

@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  // تسجيل جهاز داخل: أي user متصل
  @Post()
  create(@Body() dto: CreateDeviceDto) {
    return this.devicesService.create(dto);
  }

  // قائمة الأجهزة: أي user متصل
  @Get()
  findAll() {
    return this.devicesService.findAll();
  }

  // فسخ جهاز: admin برك (باش نتفادو أخطاء التقنيين)
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.devicesService.remove(id);
  }
}
