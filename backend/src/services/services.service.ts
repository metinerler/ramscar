import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async create(serviceData: Partial<Service>): Promise<Service> {
    // Slug otomatik generate et (title'dan)
    if (!serviceData.slug && serviceData.title) {
      serviceData.slug = serviceData.title
        .toLowerCase()
        .replace(/ç/g, 'c')
        .replace(/ğ/g, 'g')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ş/g, 's')
        .replace(/ü/g, 'u')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    
    // Order default değeri
    if (!serviceData.order) {
      serviceData.order = 0;
    }
    
    const service = this.servicesRepository.create(serviceData);
    return this.servicesRepository.save(service);
  }

  async findAll(active?: boolean): Promise<Service[]> {
    const where = active !== undefined ? { active } : {};
    return this.servicesRepository.find({ where, order: { order: 'ASC' } });
  }

  async findOne(id: string): Promise<Service> {
    return this.servicesRepository.findOne({ where: { id } });
  }

  async update(id: string, serviceData: Partial<Service>): Promise<Service> {
    await this.servicesRepository.update(id, serviceData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.servicesRepository.delete(id);
  }
}
