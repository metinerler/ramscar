import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Customer } from './customer.entity';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private repo: Repository<Customer>,
  ) {}

  async findAll(search?: string): Promise<Customer[]> {
    if (search) {
      return this.repo.find({
        where: [
          { name: Like(`%${search}%`) },
          { company: Like(`%${search}%`) },
          { phone: Like(`%${search}%`) },
          { email: Like(`%${search}%`) },
        ],
        order: { createdAt: 'DESC' },
      });
    }
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Customer> {
    return this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<Customer>): Promise<Customer> {
    const customer = this.repo.create(data);
    return this.repo.save(customer);
  }

  async update(id: string, data: Partial<Customer>): Promise<Customer> {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async updateBalance(id: string, debtDelta: number, paidDelta: number): Promise<void> {
    const customer = await this.repo.findOne({ where: { id } });
    if (!customer) return;
    await this.repo.update(id, {
      totalDebt: (customer.totalDebt || 0) + debtDelta,
      totalPaid: (customer.totalPaid || 0) + paidDelta,
    });
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }

  async getStats(): Promise<any> {
    const all = await this.repo.find();
    const totalDebt = all.reduce((s, c) => s + (c.totalDebt || 0), 0);
    const totalPaid = all.reduce((s, c) => s + (c.totalPaid || 0), 0);
    return {
      total: all.length,
      active: all.filter(c => c.isActive).length,
      totalDebt,
      totalPaid,
      balance: totalDebt - totalPaid,
    };
  }
}
