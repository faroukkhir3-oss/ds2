import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { SparePart } from './spare-part.entity';

@Injectable()
export class PartsService {
  constructor(@InjectRepository(SparePart) private readonly repo: Repository<SparePart>) {}

  findAll() {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const part = await this.repo.findOne({ where: { id } });
    // كان القطعة موش موجودة => 404
    if (!part) throw new NotFoundException(`Pièce #${id} introuvable`);
    return part;
  }

  create(dto: CreatePartDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: number, dto: UpdatePartDto) {
    const part = await this.findOne(id);
    // نبدلو برك الحقول اللي جات في الطلب (stock و/ولا price...)
    Object.assign(part, dto);
    return this.repo.save(part);
  }

  async remove(id: number) {
    const part = await this.findOne(id);
    try {
      await this.repo.remove(part);
    } catch (e) {
      // كان القطعة مستعملة في intervention، MySQL ما يخليناش نفسخوها
      if (e instanceof QueryFailedError) {
        throw new ConflictException('Impossible de supprimer : pièce utilisée dans une intervention');
      }
      throw e;
    }
    return { message: `Pièce #${id} supprimée` };
  }
}
