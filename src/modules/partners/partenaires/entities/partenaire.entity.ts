import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Enseigne } from '../../enseignes/entities/enseignes.entity';

@Entity({
  name: 'partenaires',
})
export class Partenaire {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    nullable: true,
  })
  email: string;

  @Column({
    nullable: true,
  })
  phoneNumber: string;

  @Column()
  countryId: string;

  @OneToMany(() => Enseigne, (enseigne) => enseigne.partenaire)
  enseignes: Enseigne[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
