import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('settings')
export class Settings {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // SITE IDENTITY
  @Column({ type: 'text', nullable: true })
  siteName: string;

  @Column({ type: 'text', nullable: true })
  siteTagline: string;

  // HEADER SETTINGS
  @Column({ type: 'text', nullable: true })
  headerLogo: string; // Logo URL

  @Column({ type: 'text', nullable: true })
  headerText: string; // Logo yanında metin

  @Column({ type: 'text', nullable: true })
  headerBgColor: string;

  @Column({ type: 'text', nullable: true })
  headerTextColor: string;

  // HERO SECTION
  @Column({ type: 'text', nullable: true })
  heroTitleLight: string; // "Otomotiv Filtre Üretiminde"

  @Column({ type: 'text', nullable: true })
  heroTitleBold: string; // "Güvenilir Tedarikçi"

  @Column({ type: 'text', nullable: true })
  heroSubtitle: string;

  @Column({ type: 'text', nullable: true })
  heroImage: string;

  @Column({ type: 'json', nullable: true })
  heroFeatures: { icon: string; title: string; subtitle: string }[];

  // ABOUT / EXPERTISE SECTION
  @Column({ type: 'text', nullable: true })
  expertiseLabel: string;

  @Column({ type: 'text', nullable: true })
  expertiseTitleLight: string;

  @Column({ type: 'text', nullable: true })
  expertiseTitleDark: string;

  @Column({ type: 'text', nullable: true })
  expertiseDescription: string;

  @Column({ type: 'text', nullable: true })
  expertiseImage: string;

  @Column({ type: 'json', nullable: true })
  expertiseFeatures: { icon: string; title: string; subtitle: string }[];

  // SERVICES SECTION
  @Column({ type: 'text', nullable: true })
  servicesLabel: string;

  @Column({ type: 'text', nullable: true })
  servicesTitle: string;

  @Column({ type: 'text', nullable: true })
  servicesDescription: string;

  @Column({ type: 'text', nullable: true })
  servicesImage: string;

  // BLOG SECTION
  @Column({ type: 'text', nullable: true })
  blogSectionTitle: string;

  @Column({ type: 'text', nullable: true })
  blogSectionSubtitle: string;

  // SECTION ORDER (for homepage drag-and-drop reordering)
  @Column({ type: 'json', nullable: true })
  sectionOrder: string[];

  // FOOTER SETTINGS
  @Column({ type: 'text', nullable: true })
  footerText: string;

  @Column({ type: 'text', nullable: true })
  footerBgColor: string;

  @Column({ type: 'text', nullable: true })
  footerTextColor: string;

  @Column({ type: 'text', nullable: true })
  footerDescription: string;

  // BUTTON SETTINGS
  @Column({ type: 'text', nullable: true })
  primaryButtonColor: string;

  @Column({ type: 'text', nullable: true })
  primaryButtonHoverColor: string;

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
