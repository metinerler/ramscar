import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  brand: string | null;

  @Column({ nullable: true })
  category: string | null;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  productCode: string;

  @Column('text', { nullable: true })
  oemNumbers: string | null;

  @Column('text', { nullable: true })
  mannCode: string | null;

  @Column('text', { nullable: true })
  mahleCode: string | null;

  @Column('text', { nullable: true })
  boschCode: string | null;

  @Column('text', { nullable: true })
  ufiCode: string | null;

  @Column('text', { nullable: true })
  image: string | null;

  @Column({ default: 0 })
  order: number;

  @Column({ default: true })
  active: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
