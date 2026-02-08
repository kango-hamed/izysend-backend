import { Enseigne } from 'src/modules/partners/enseignes/entities/enseignes.entity';
import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { CountryCurrencyEnum, CountryStatusEnum } from '../enums/country.enum';

@Entity({
  name: 'countries',
})
export class Country {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    nullable: true,
    default: null,
  })
  isoCode: string;

  @Column({
    nullable: true,
    default: null,
  })
  flag: string;

  @Column()
  code: string;

  @Column({
    type: 'enum',
    enum: CountryCurrencyEnum,
  })
  currency: CountryCurrencyEnum;

  @OneToMany(() => Enseigne, (enseigne) => enseigne.country)
  enseignes: Enseigne[];

  @Column({
    type: 'enum',
    enum: CountryStatusEnum,
  })
  status: CountryStatusEnum;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
