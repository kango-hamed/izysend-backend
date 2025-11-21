import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Bon } from '../../bons/entities/bons.entity';
import { Partenaire } from 'src/partenaires/entities/partenaire.entity';

@Entity({
  name: 'enseignes',
})
export class Enseigne {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  partenaireId: string;

  @ManyToOne(() => Partenaire, (partenaire) => partenaire.enseignes)
  @JoinColumn({ name: 'partenaireId' })
  partenaire: Partenaire;

  @ManyToMany(() => Bon, (bon) => bon.enseignes)
  bons: Bon[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
