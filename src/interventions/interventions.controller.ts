import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthUser, CurrentUser } from '../common/current-user.decorator';
import { Role } from '../common/enums';
import { Roles } from '../common/roles.decorator';
import { CreateInterventionDto } from './dto/create-intervention.dto';
import { InterventionsService } from './interventions.service';

@Controller('interventions')
export class InterventionsController {
  constructor(private readonly interventionsService: InterventionsService) {}

  // التقنيين برك: المدير (ADMIN) ما يقدرش يعمل intervention
  // الـ id متاع التقني ناخذوه من الـ token
  @Post()
  @Roles(Role.TECH)
  create(@Body() dto: CreateInterventionDto, @CurrentUser() user: AuthUser) {
    return this.interventionsService.create(dto, user.id);
  }

  // endpoint زدناه: قائمة التدخلات (أي user متصل)
  @Get()
  findAll() {
    return this.interventionsService.findAll();
  }
}
