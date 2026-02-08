import { CollectionStatusEnum } from 'src/modules/catalog/collections/enums/collections.enum';
import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity({
  name: 'orders',
})
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  amount: number;

  @Column({
    nullable: true,
  })
  email: string;

  @Column({
    nullable: true,
    name: 'phone_number',
  })
  phoneNumber: string;

  @Column({
    type: 'enum',
    enum: CollectionStatusEnum,
    default: CollectionStatusEnum.PENDING,
  })
  status: string;

  @Column({
    type: 'uuid',
  })
  enseigneId: string;

  @Column({
    type: 'uuid',
    nullable: true,
  })
  bonId: string;

  @Column({
    type: 'uuid',
    nullable: true,
  })
  userId: string;

  @Column({
    type: 'jsonb',
    nullable: true,
  })
  user: Record<string, any>;

  @Column()
  countryId: string;

  @PrimaryGeneratedColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
