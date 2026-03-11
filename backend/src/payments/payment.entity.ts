import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export type PaymentType = 'nakit' | 'havale' | 'kredi_karti' | 'cek' | 'senet' | 'diger';
export type PaymentDirection = 'tahsilat' | 'iade';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  customerId: string;

  @Column()
  customerName: string; // Cache

  @Column({ nullable: true })
  customerOrderId: string; // Hangi siparişe ait (opsiyonel)

  @Column({ nullable: true })
  orderNo: string; // Cache

  @Column({ type: 'real' })
  amount: number;

  @Column({ default: 'tahsilat' })
  direction: PaymentDirection; // tahsilat | iade

  @Column({ default: 'nakit' })
  paymentType: PaymentType;

  @Column({ nullable: true })
  paymentDate: string; // ISO tarih

  @Column({ nullable: true })
  referenceNo: string; // Dekont/çek no

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;
}
