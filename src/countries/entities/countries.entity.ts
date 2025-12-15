import {
  Column,
  CreateDateColumn,
  Entity,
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

  @Column()
  code: string;

  @Column({
    type: 'enum',
    enum: CountryCurrencyEnum,
  })
  currency: CountryCurrencyEnum;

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
