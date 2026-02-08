import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  CollectionChannelEnum,
  CollectionStatusEnum,
} from '../enums/collections.enum';

@Entity({
  name: 'paiement',
})
export class Collection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'amount', nullable: true })
  amount: string;

  @Column({ nullable: true, name: 'amount_before_sending' })
  amountBeforeSending: string;

  @Column({ name: 'amount_after_sending', nullable: true })
  amountAfterSending: string;

  @Column({ name: 'receiver_phone_number', nullable: true })
  receiverPhoneNumber: string;

  @Column({ name: 'fees', nullable: true })
  fees: string;

  @Column({
    name: 'channel',
    nullable: true,
    type: 'enum',
    enum: CollectionChannelEnum,
  })
  channel: CollectionChannelEnum;

  @Column({ name: 'reference_operateur', default: null, nullable: true })
  referenceOperateur: string;

  @Column({ name: 'reference_marchand', default: null, nullable: true })
  referenceMarchand: string;

  @Column({ name: 'partner_transaction_id', default: null, nullable: true })
  partner_transaction_id: string;

  @Column({ name: 'message', default: null, nullable: true })
  message: string;

  @Column({ name: 'aggregator_name', default: null, nullable: true })
  aggregator_name: string;

  @Column({ name: 'country', default: 'CI', nullable: true })
  country: string;

  @Column({ name: 'receiver_country', default: 'CI', nullable: true })
  receiverCountry?: string;

  @Column({ name: 'currency', default: 'EUR', nullable: true })
  currency: string;

  @Column({ name: 'receiver_currency', default: 'XOF', nullable: true })
  receiverCurrency?: string;

  @Column({ nullable: true, default: null })
  senderOperateur: string;

  @Column({ name: 'promo_code', nullable: true, default: null })
  promoCode: string;

  @Column({
    name: 'order_id',
    type: 'uuid',
  })
  orderId: string;

  @Column({ name: 'reference' })
  reference: string;

  @Column({
    type: 'enum',
    enum: CollectionStatusEnum,
    default: CollectionStatusEnum.PENDING,
  })
  status: string;

  @Column({
    type: 'jsonb',
    name: 'processor_response',
    nullable: true,
  })
  processorResponse: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
