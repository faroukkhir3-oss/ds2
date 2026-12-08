import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDeviceDto } from './dto/create-device.dto';
import { Device } from './device.entity';

@Injectable()
export class DevicesService {
  constructor(@InjectRepository(Device) private readonly repo: Repository<Device>) {}

  async create(dto: CreateDeviceDto) {
    // كان نفس الـ serialNumber موجود => 409 Conflict
    if (await this.repo.exist({ where: { serialNumber: dto.serialNumber } })) {
      throw new ConflictException('Un appareil avec ce numéro de série existe déjà');
    }
    // status = PENDING و grade = NONE par défaut (معرّفين في الـ entity)
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  async remove(id: number) {
    const device = await this.repo.findOne({ where: { id } });
    // كان الجهاز موش موجود => 404
    if (!device) throw new NotFoundException(`Appareil #${id} introuvable`);
    await this.repo.remove(device);
    return { message: `Appareil #${id} supprimé` };
  }
}
