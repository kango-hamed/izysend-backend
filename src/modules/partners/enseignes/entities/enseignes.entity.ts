import { Country } from 'src/countries/entities/countries.entity';
import { Category } from 'src/modules/catalog/categories/entities/category.entity';
import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    JoinTable,
    ManyToMany,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Partenaire } from '../../partenaires/entities/partenaire.entity';
import { EnseignePrice } from '../interfaces/enseigne-price.interface';

@Entity({ name: 'enseignes' })
export class Enseigne {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  partenaireId: string;

  @Column()
  countryId: string;

  @ManyToOne(() => Country, (country) => country.enseignes)
  @JoinColumn({ name: 'countryId' })
  country: Country;

  @Column({
    nullable: true,
  })
  logo: string;

  @ManyToOne(() => Partenaire, (partenaire) => partenaire.enseignes)
  @JoinColumn({ name: 'partenaireId' })
  partenaire: Partenaire;

  @ManyToMany(() => Category, (category) => category.enseignes, {
    cascade: false, // important (on gère les catégories existantes)
  })
  @JoinTable({
    name: 'enseignes_categories', // table de jointure
    joinColumn: { name: 'enseigneId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'categoryId', referencedColumnName: 'id' },
  })
  categories: Category[];

  @Column({
    type: 'jsonb',
    nullable: true,
  })
  prices: EnseignePrice[];

  @Column({
    default: true,
  })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
