import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';

import { Enseigne } from '../../enseignes/entities/enseignes.entity';

@Entity({
  name: 'bons',
})
export class Bon {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column()
  code: string;

  @Column()
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ default: false })
  isUsed: boolean;

  @Column()
  currency: string;

  @Column({ nullable: false })
  qrCode: string;

  @ManyToMany(() => Enseigne, (enseigne) => enseigne.bons)
  @JoinTable({ name: 'bon_enseignes' })
  enseignes: Enseigne[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
