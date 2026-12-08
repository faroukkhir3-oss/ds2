import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post,
} from '@nestjs/common';
import { Role } from '../common/enums';
import { Roles } from '../common/roles.decorator';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { PartsService } from './parts.service';

@Controller('parts')
export class PartsController {
  constructor(private readonly partsService: PartsService) {}

  // أي user متصل يقدر يشوف الستوك
  @Get()
  findAll() {
    return this.partsService.findAll();
  }

  // إضافة قطعة جديدة: المدير برك
  @Post()
  @Roles(Role.ADMIN)
  create(@Body() dto: CreatePartDto) {
    return this.partsService.create(dto);
  }

  // تعديل الستوك ولا السعر: المدير برك
  @Patch(':id')
  @Roles(Role.ADMIN)
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePartDto) {
    return this.partsService.update(id, dto);
  }

  // فسخ قطعة: المدير برك
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partsService.remove(id);
  }
}
