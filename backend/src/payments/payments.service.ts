import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { CustomersService } from '../customers/customers.service';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private repo: Repository<Payment>,
    private customersService: CustomersService,
  ) {}

  async findAll(customerId?: string): Promise<Payment[]> {
    const where: any = {};
    if (customerId) where.customerId = customerId;
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Payment> {
    return this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<Payment>): Promise<Payment> {
    const payment = this.repo.create(data);
    const saved = await this.repo.save(payment);
    // Update customer paid balance
    const delta = data.direction === 'iade' ? -data.amount : data.amount;
    await this.customersService.updateBalance(data.customerId, 0, delta);
    return saved;
  }

  async delete(id: string): Promise<void> {
    const payment = await this.repo.findOne({ where: { id } });
    if (payment) {
      // Reverse the paid amount
      const delta = payment.direction === 'iade' ? -payment.amount : payment.amount;
      await this.customersService.updateBalance(payment.customerId, 0, -delta);
      await this.repo.delete(id);
    }
  }

  async getCustomerLedger(customerId: string): Promise<any> {
    const payments = await this.repo.find({ where: { customerId }, order: { createdAt: 'ASC' } });
    let balance = 0;
    const ledger = payments.map(p => {
      const amount = p.direction === 'iade' ? -p.amount : p.amount;
      balance += amount;
      return { ...p, runningBalance: balance };
    });
    return { ledger, totalPaid: balance };
  }
}
