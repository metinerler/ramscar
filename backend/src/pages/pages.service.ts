import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from './page.entity';

@Injectable()
export class PagesService {
  constructor(
    @InjectRepository(Page)
    private pagesRepository: Repository<Page>,
  ) {}

  async create(pageData: Partial<Page>): Promise<Page> {
    const page = this.pagesRepository.create(pageData);
    return this.pagesRepository.save(page);
  }

  async findAll(): Promise<Page[]> {
    return this.pagesRepository.find();
  }

  async findOne(id: string): Promise<Page> {
    return this.pagesRepository.findOne({ where: { id } });
  }

  async findBySlug(slug: string): Promise<Page> {
    return this.pagesRepository.findOne({ where: { slug } });
  }

  async update(id: string, pageData: Partial<Page>): Promise<Page> {
    await this.pagesRepository.update(id, pageData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.pagesRepository.delete(id);
  }
}
