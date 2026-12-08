import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { DeviceStatus } from '../common/enums';
import { Device } from '../devices/device.entity';
import { SparePart } from '../parts/spare-part.entity';
import { User } from '../users/user.entity';
import { CreateInterventionDto } from './dto/create-intervention.dto';
import { Intervention } from './intervention.entity';

@Injectable()
export class InterventionsService {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(Intervention) private readonly repo: Repository<Intervention>,
  ) {}

  /**
   * 1. التقني (من الـ token JWT) يتسجل أوتوماتيك كـ auteur.
   * 2. Transaction: نتأكدو من الستوك و ننقصوه (كان ما كفاش => 400 وكل شي يتلغى).
   * 3. الجهاز يولي REPAIRING.
   */
  async create(dto: CreateInterventionDto, technicianId: number) {
    return this.dataSource.transaction(async (manager) => {
      // نجيبو التقني اللي عامل الطلب
      const technician = await manager.findOne(User, { where: { id: technicianId } });
      if (!technician) throw new UnauthorizedException('Utilisateur introuvable');

      // نتأكدو الجهاز موجود
      const device = await manager.findOne(Device, { where: { id: dto.deviceId } });
      if (!device) throw new NotFoundException(`Appareil #${dto.deviceId} introuvable`);

      // كان نفس القطعة تعاود برشا مرات نجمعو الكميات
      const wanted = new Map<number, number>();
      for (const p of dto.parts ?? []) {
        wanted.set(p.partId, (wanted.get(p.partId) ?? 0) + (p.quantity ?? 1));
      }

      const usedParts: SparePart[] = [];
      for (const [partId, quantity] of wanted) {
        // verrou: باش زوز طلبات في نفس الوقت ما يخربوش الستوك
        const part = await manager.findOne(SparePart, {
          where: { id: partId },
          lock: { mode: 'pessimistic_write' },
        });
        if (!part) throw new NotFoundException(`Pièce #${partId} introuvable`);
        // كان الستوك أقل من المطلوب => 400 Bad Request والـ transaction تتلغى
        if (part.stock < quantity) {
          throw new BadRequestException(
            `Stock insuffisant pour "${part.name}" (demandé : ${quantity}, disponible : ${part.stock})`,
          );
        }
        // ننقصو الكمية المستعملة من الستوك
        part.stock -= quantity;
        await manager.save(part);
        usedParts.push(part);
      }

      // الجهاز يولي REPAIRING (يتصلّح توّا)
      device.status = DeviceStatus.REPAIRING;
      await manager.save(device);

      // نخلقو الـ intervention ونربطوها بالتقني والجهاز والقطع
      const intervention = manager.create(Intervention, {
        description: dto.description,
        date: dto.date ? new Date(dto.date) : new Date(),
        device,
        technician,
        parts: usedParts,
      });
      const saved = await manager.save(intervention);

      return {
        id: saved.id,
        date: saved.date,
        description: saved.description,
        technician: { id: technician.id, username: technician.username },
        device,
        parts: usedParts,
      };
    });
  }

  // قائمة كل التدخلات مع الجهاز والتقني والقطع
  findAll() {
    return this.repo.find({
      relations: { device: true, technician: true, parts: true },
      order: { id: 'ASC' },
    });
  }
}
