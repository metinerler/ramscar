import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('pages')
export class Page {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  slug: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  heroTitle: string;

  @Column({ type: 'text', nullable: true })
  heroSubtitle: string;

  @Column({ nullable: true })
  heroImage: string;

  @Column({ type: 'json', nullable: true })
  content: any;

  @Column({ type: 'json', nullable: true })
  seo: any;

  @Column({ default: true })
  published: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
