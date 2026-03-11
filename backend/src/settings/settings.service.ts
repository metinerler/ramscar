import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Settings } from './settings.entity';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Settings)
    private settingsRepository: Repository<Settings>,
  ) {}

  async getSettings(): Promise<Settings> {
    let settings = await this.settingsRepository.findOne({ where: {} });
    
    if (!settings) {
      settings = await this.settingsRepository.save({
        address: 'Örnek Mahallesi, Gümrük Sokak No: 123, Beylikdüzü / İstanbul',
        phone1: '+90 (212) 555 0000',
        phone2: '+90 (555) 123 4567',
        email1: 'info@ramscar.com',
        email2: 'destek@ramscar.com',
        workingHoursWeekday: '09:00 - 18:00',
        workingHoursEmergency: '7/24 Hizmet',
        mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.6940818861207!2d28.640869315444624!3d41.00201467929994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b555e8b3b3b3b3%3A0x3b3b3b3b3b3b3b3b!2zxLBzdGFuYnVs!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str',
      });
    }
    
    return settings;
  }

  async updateSettings(updateData: Partial<Settings>): Promise<Settings> {
    const settings = await this.getSettings();
    await this.settingsRepository.update(settings.id, updateData);
    return this.getSettings();
  }
}
