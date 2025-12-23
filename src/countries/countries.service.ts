import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from './entities/countries.entity';
import { Repository } from 'typeorm';
import { CreateCountryDto } from './dto/create-country.dto';
import { CountryStatusEnum } from './enums/country.enum';

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly repository: Repository<Country>,
  ) {}

  async create(payload: CreateCountryDto): Promise<Country> {
    return await this.repository.save(payload);
  }

  async getAllCountries(): Promise<Country[]> {
    return await this.repository.find();
  }

  async findById(id: string): Promise<Country> {
    const country = await this.repository.findOne({
      where: { id },
    });

    if (!country) {
      throw new NotFoundException('Pays non trouvé');
    }

    return country;
  }

  async getAllActiveCountries(): Promise<Country[]> {
    return await this.repository.find({
      where: {
        status: CountryStatusEnum.ACTIVE,
      },
    });
  }

  async getAllInactiveCountries(): Promise<Country[]> {
    return await this.repository.find({
      where: {
        status: CountryStatusEnum.INACTIVE,
      },
    });
  }

  async enableCountry(country_id: string): Promise<Country> {
    const country = await this.repository.findOne({
      where: {
        id: country_id,
      },
    });
    if (!country) {
      throw new NotFoundException("This country doesn't exist");
    }

    await this.repository.update(country.id, {
      status: CountryStatusEnum.ACTIVE,
    });

    return country;
  }

  async disabledCountry(country_id: string): Promise<Country> {
    const country = await this.repository.findOne({
      where: {
        id: country_id,
      },
    });
    if (!country) {
      throw new NotFoundException("This country doesn't exist");
    }

    await this.repository.update(country.id, {
      status: CountryStatusEnum.INACTIVE,
    });

    return country;
  }
}
