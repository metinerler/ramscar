import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Faq } from './faq.entity';

@Injectable()
export class FaqService {
  constructor(
    @InjectRepository(Faq)
    private faqRepository: Repository<Faq>,
  ) {}

  async findAll(): Promise<Faq[]> {
    return this.faqRepository.find({
      where: { published: true },
      order: { order: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Faq> {
    return this.faqRepository.findOne({ where: { id } });
  }

  async create(createFaqDto: Partial<Faq>): Promise<Faq> {
    const faq = this.faqRepository.create(createFaqDto);
    return this.faqRepository.save(faq);
  }

  async update(id: string, updateFaqDto: Partial<Faq>): Promise<Faq> {
    await this.faqRepository.update(id, updateFaqDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.faqRepository.delete(id);
  }

  async findAllForAdmin(): Promise<Faq[]> {
    return this.faqRepository.find({
      order: { order: 'ASC' },
    });
  }
}
