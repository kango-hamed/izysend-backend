import { CollectionStatusEnum } from 'src/collections/enums/collections.enum';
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

  @PrimaryGeneratedColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
