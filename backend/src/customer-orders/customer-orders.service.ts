import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomerOrder } from './customer-order.entity';
import { CustomersService } from '../customers/customers.service';

@Injectable()
export class CustomerOrdersService {
  constructor(
    @InjectRepository(CustomerOrder)
    private repo: Repository<CustomerOrder>,
    private customersService: CustomersService,
  ) {}

  private async generateOrderNo(): Promise<string> {
    const year = new Date().getFullYear();
    const count = await this.repo.count();
    return `SO-${year}-${String(count + 1).padStart(4, '0')}`;
  }

  async findAll(customerId?: string): Promise<CustomerOrder[]> {
    const where: any = {};
    if (customerId) where.customerId = customerId;
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<CustomerOrder> {
    return this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<CustomerOrder>): Promise<CustomerOrder> {
    const grandTotal = this.calcGrandTotal(data);
    const rate = data.exchangeRate || 1;
    const grandTotalTRY = Math.round(grandTotal * rate * 100) / 100;
    const order = this.repo.create({
      ...data,
      grandTotal,
      grandTotalTRY,
      currency: data.currency || 'TRY',
      exchangeRate: rate,
      orderNo: await this.generateOrderNo(),
      statusHistory: JSON.stringify([{ status: 'beklemede', date: new Date().toISOString(), note: 'Sipariş oluşturuldu' }]),
    });
    const saved = await this.repo.save(order);
    await this.customersService.updateBalance(data.customerId, grandTotalTRY, 0);
    return saved;
  }

  async update(id: string, data: Partial<CustomerOrder>): Promise<CustomerOrder> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) throw new Error('Not found');

    if (data.status && data.status !== existing.status) {
      const history = JSON.parse(existing.statusHistory || '[]');
      history.push({ status: data.status, date: new Date().toISOString(), note: data.notes || '' });
      data.statusHistory = JSON.stringify(history);
    }

    // Recalculate total if pricing changed
    if (data.unitPrice !== undefined || data.quantity !== undefined || data.discount !== undefined || data.tax !== undefined || data.exchangeRate !== undefined) {
      const updated = { ...existing, ...data };
      data.grandTotal = this.calcGrandTotal(updated);
      const rate = data.exchangeRate ?? existing.exchangeRate ?? 1;
      data.grandTotalTRY = Math.round(data.grandTotal * rate * 100) / 100;
      // Adjust customer debt delta (TL cinsinden)
      const delta = data.grandTotalTRY - (existing.grandTotalTRY || existing.grandTotal);
      await this.customersService.updateBalance(existing.customerId, delta, 0);
    }

    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async delete(id: string): Promise<void> {
    const order = await this.repo.findOne({ where: { id } });
    if (order) {
      // Reverse the debt (TL cinsinden)
      const debtTRY = order.grandTotalTRY || order.grandTotal;
      await this.customersService.updateBalance(order.customerId, -debtTRY, 0);
      await this.repo.delete(id);
    }
  }

  private calcGrandTotal(d: Partial<CustomerOrder>): number {
    const subtotal = (d.unitPrice || 0) * (d.quantity || 1) - (d.discount || 0);
    const taxAmount = subtotal * ((d.tax || 0) / 100);
    return Math.round((subtotal + taxAmount) * 100) / 100;
  }
}
