import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contact.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact)
    private contactsRepository: Repository<Contact>,
  ) {}

  async create(contactData: Partial<Contact>): Promise<Contact> {
    const contact = this.contactsRepository.create(contactData);
    return this.contactsRepository.save(contact);
  }

  async findAll(): Promise<Contact[]> {
    return this.contactsRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Contact> {
    return this.contactsRepository.findOne({ where: { id } });
  }

  async markAsRead(id: string): Promise<Contact> {
    await this.contactsRepository.update(id, { isRead: true });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.contactsRepository.delete(id);
  }
}
