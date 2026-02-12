import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('settings')
export class Settings {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // HEADER SETTINGS
  @Column({ type: 'text', nullable: true })
  headerLogo: string; // Logo URL

  @Column({ type: 'text', nullable: true })
  headerText: string; // Logo yanında metin

  @Column({ type: 'text', nullable: true })
  headerBgColor: string; // Background color

  @Column({ type: 'text', nullable: true })
  headerTextColor: string; // Text color

  // FOOTER SETTINGS
  @Column({ type: 'text', nullable: true })
  footerText: string; // Telif hakkı metni

  @Column({ type: 'text', nullable: true })
  footerBgColor: string; // Background color

  @Column({ type: 'text', nullable: true })
  footerTextColor: string; // Text color

  @Column({ type: 'text', nullable: true })
  footerDescription: string; // Footer açıklaması

  // BUTTON SETTINGS
  @Column({ type: 'text', nullable: true })
  primaryButtonColor: string; // Primary buton rengi

  @Column({ type: 'text', nullable: true })
  primaryButtonHoverColor: string; // Hover rengi

  // CONTACT SETTINGS
  @Column({ type: 'text', nullable: true })
  address: string;

  @Column({ type: 'text', nullable: true })
  phone1: string;

  @Column({ type: 'text', nullable: true })
  phone2: string;

  @Column({ type: 'text', nullable: true })
  email1: string;

  @Column({ type: 'text', nullable: true })
  email2: string;

  @Column({ type: 'text', nullable: true })
  workingHoursWeekday: string;

  @Column({ type: 'text', nullable: true })
  workingHoursEmergency: string;

  @Column({ type: 'text', nullable: true })
  mapEmbedUrl: string;

  @Column({ type: 'simple-array', nullable: true })
  socialMedia: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
