import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export type OrderStatus = 'beklemede' | 'hazirlaniyor' | 'kargoda' | 'teslim_edildi' | 'iptal';

@Entity('customer_orders')
export class CustomerOrder {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  orderNo: string; // Sipariş no: SO-2026-0001

  @Column()
  customerId: string;

  @Column()
  customerName: string; // Cache

  @Column({ nullable: true })
  productionOrderId: string; // Üretim emriyle bağlantı (opsiyonel)

  @Column({ nullable: true })
  productName: string;

  @Column({ nullable: true })
  productCode: string;

  @Column({ nullable: true })
  category: string;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  @Column({ type: 'real', default: 0 })
  unitPrice: number;

  @Column({ type: 'real', default: 0 })
  totalPrice: number;

  @Column({ type: 'real', default: 0 })
  discount: number; // İndirim tutarı

  @Column({ type: 'real', default: 0 })
  tax: number; // KDV oranı (%)

  @Column({ type: 'real', default: 0 })
  grandTotal: number; // KDV dahil net tutar

  @Column({ default: 'TRY' })
  currency: string; // TRY | USD | EUR

  @Column({ type: 'real', default: 1 })
  exchangeRate: number; // 1 birim = kaç TL (TRY için 1)

  @Column({ type: 'real', default: 0 })
  grandTotalTRY: number; // TL karşılığı (kur × grandTotal)

  @Column({ default: 'beklemede' })
  status: OrderStatus;

  @Column({ nullable: true })
  dueDate: string; // Teslim tarihi

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'text', nullable: true })
  statusHistory: string; // JSON

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
