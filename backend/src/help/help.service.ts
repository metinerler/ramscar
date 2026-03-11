import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HelpCategory } from './help-category.entity';
import { HelpSection } from './help-section.entity';

@Injectable()
export class HelpService {
  constructor(
    @InjectRepository(HelpCategory)
    private categoryRepo: Repository<HelpCategory>,
    @InjectRepository(HelpSection)
    private sectionRepo: Repository<HelpSection>,
  ) {}

  async findAllCategories(activeOnly = false): Promise<HelpCategory[]> {
    const where = activeOnly ? { active: true } : {};
    const categories = await this.categoryRepo.find({
      where,
      order: { order: 'ASC' },
      relations: ['sections'],
    });
    for (const cat of categories) {
      if (activeOnly) {
        cat.sections = cat.sections.filter((s) => s.active);
      }
      cat.sections.sort((a, b) => a.order - b.order);
    }
    return categories;
  }

  async findOneCategory(id: string): Promise<HelpCategory> {
    return this.categoryRepo.findOne({ where: { id }, relations: ['sections'] });
  }

  async createCategory(data: Partial<HelpCategory>): Promise<HelpCategory> {
    const category = this.categoryRepo.create(data);
    return this.categoryRepo.save(category);
  }

  async updateCategory(id: string, data: Partial<HelpCategory>): Promise<HelpCategory> {
    await this.categoryRepo.update(id, data);
    return this.findOneCategory(id);
  }

  async removeCategory(id: string): Promise<void> {
    await this.categoryRepo.delete(id);
  }

  async findAllSections(categoryId?: string): Promise<HelpSection[]> {
    const where = categoryId ? { categoryId } : {};
    return this.sectionRepo.find({ where, order: { order: 'ASC' } });
  }

  async findOneSection(id: string): Promise<HelpSection> {
    return this.sectionRepo.findOne({ where: { id } });
  }

  async createSection(data: Partial<HelpSection>): Promise<HelpSection> {
    const section = this.sectionRepo.create(data);
    return this.sectionRepo.save(section);
  }

  async updateSection(id: string, data: Partial<HelpSection>): Promise<HelpSection> {
    await this.sectionRepo.update(id, data);
    return this.findOneSection(id);
  }

  async removeSection(id: string): Promise<void> {
    await this.sectionRepo.delete(id);
  }
}
