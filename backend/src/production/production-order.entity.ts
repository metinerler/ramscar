import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export type ProductionStatus = 'beklemede' | 'uretimde' | 'kalite_kontrol' | 'tamamlandi' | 'iptal';

@Entity('production_orders')
export class ProductionOrder {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  orderNo: string; // Otomatik: PO-2026-0001

  @Column()
  productName: string; // Ürün adı (serbest metin veya ürün kataloğundan)

  @Column({ nullable: true })
  productCode: string; // Ürün kodu / OEM kodu

  @Column({ nullable: true })
  productId: string; // products tablosundaki id (opsiyonel)

  @Column({ nullable: true })
  category: string; // Ürün kategorisi

  @Column({ type: 'int', default: 1 })
  quantity: number; // Üretilecek adet

  @Column({ type: 'int', default: 0 })
  completedQty: number; // Tamamlanan adet

  @Column({ default: 'beklemede' })
  status: ProductionStatus;

  @Column({ nullable: true })
  assignedTo: string; // Üretimci user id

  @Column({ nullable: true })
  assignedName: string; // Üretimci adı (cache)

  @Column({ type: 'text', nullable: true })
  notes: string; // Notlar

  @Column({ type: 'text', nullable: true })
  workerNote: string; // Üretimcinin notu

  @Column({ nullable: true })
  dueDate: string; // Termin tarihi (ISO string)

  @Column({ type: 'text', nullable: true })
  statusHistory: string; // JSON: [{status, date, user, note}]

  @Column({ default: 'normal' })
  priority: string; // low | normal | high | urgent

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
