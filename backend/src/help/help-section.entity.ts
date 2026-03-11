import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { HelpCategory } from './help-category.entity';

@Entity('help_sections')
export class HelpSection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text', { nullable: true })
  description: string;

  @Column('simple-json', { nullable: true })
  tags: string[];

  @Column('text', { nullable: true })
  overview: string;

  @Column('text', { nullable: true })
  input: string;

  @Column('text', { nullable: true })
  process: string;

  @Column('text', { nullable: true })
  timeline: string;

  @Column('text', { nullable: true })
  revision: string;

  @Column('text', { nullable: true })
  documents: string;

  @Column('text', { nullable: true })
  followup: string;

  @Column('text', { nullable: true })
  issues: string;

  @Column('text', { nullable: true })
  scope: string;

  @Column('text', { nullable: true })
  owner: string;

  @Column({ default: 0 })
  order: number;

  @Column({ default: true })
  active: boolean;

  @Column()
  categoryId: string;

  @ManyToOne(() => HelpCategory, (category) => category.sections, { onDelete: 'CASCADE' })
  category: HelpCategory;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
