import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductionOrder, ProductionStatus } from './production-order.entity';

@Injectable()
export class ProductionService {
  constructor(
    @InjectRepository(ProductionOrder)
    private repo: Repository<ProductionOrder>,
  ) {}

  private async generateOrderNo(): Promise<string> {
    const year = new Date().getFullYear();
    const count = await this.repo.count();
    return `PO-${year}-${String(count + 1).padStart(4, '0')}`;
  }

  async findAll(status?: string): Promise<ProductionOrder[]> {
    const where: any = {};
    if (status) where.status = status;
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findByAssignee(userId: string): Promise<ProductionOrder[]> {
    return this.repo.find({ where: { assignedTo: userId }, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<ProductionOrder> {
    return this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<ProductionOrder>): Promise<ProductionOrder> {
    const order = this.repo.create({
      ...data,
      orderNo: await this.generateOrderNo(),
      statusHistory: JSON.stringify([{ status: 'beklemede', date: new Date().toISOString(), note: 'İş emri oluşturuldu' }]),
    });
    return this.repo.save(order);
  }

  async update(id: string, data: Partial<ProductionOrder>): Promise<ProductionOrder> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) throw new Error('Not found');

    // Durum değişikliğinde history'e ekle
    if (data.status && data.status !== existing.status) {
      const history = JSON.parse(existing.statusHistory || '[]');
      history.push({
        status: data.status,
        date: new Date().toISOString(),
        note: data.workerNote || '',
        user: data.assignedName || '',
      });
      data.statusHistory = JSON.stringify(history);
    }

    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async remove(id: string): Promise<void> {
    await this.repo.delete(id);
  }

  async getStats() {
    const [total, beklemede, uretimde, kalite, tamamlandi] = await Promise.all([
      this.repo.count(),
      this.repo.count({ where: { status: 'beklemede' } }),
      this.repo.count({ where: { status: 'uretimde' } }),
      this.repo.count({ where: { status: 'kalite_kontrol' } }),
      this.repo.count({ where: { status: 'tamamlandi' } }),
    ]);
    return { total, beklemede, uretimde, kalite_kontrol: kalite, tamamlandi };
  }
}
