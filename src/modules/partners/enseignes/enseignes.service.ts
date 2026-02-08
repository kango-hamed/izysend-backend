import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CountriesService } from 'src/countries/countries.service';
import { ZenditGateway } from 'src/gateways/zendit.gateway';
import { CategoriesService } from 'src/modules/catalog/categories/categories.service';
import { Repository } from 'typeorm';
import { CreateEnseigneDto } from './dto/create-enseigne.dto';
import { Enseigne } from './entities/enseignes.entity';

@Injectable()
export class EnseignesService {
  constructor(
    @InjectRepository(Enseigne)
    private repository: Repository<Enseigne>,
    private readonly categoriesService: CategoriesService,
    private readonly countryService: CountriesService,
    private readonly zenditGateway: ZenditGateway,
  ) {}

  async findAll(): Promise<Enseigne[]> {
    return this.repository.find();
  }

  async create(dto: CreateEnseigneDto): Promise<Enseigne> {
    const categories = await this.categoriesService.findByIds(dto.categoryIds);
    if (!categories.length) {
      throw new BadRequestException('Catégories invalides');
    }

    const country = await this.countryService.findById(dto.countryId);
    if (!country) {
      throw new BadRequestException('Pays non trouvé');
    }

    const enseigne = this.repository.create({
      name: dto.name,
      partenaireId: dto.partenaireId,
      countryId: country.id,
      country,
      categories,
      prices: dto.prices,
    });

    return this.repository.save(enseigne);
  }

  async findById(id: string): Promise<Enseigne> {
    const enseigne = await this.repository.findOne({
      where: { id },
      relations: ['categories', 'partenaire'],
    });

    if (!enseigne) {
      throw new NotFoundException('Enseigne non trouvée');
    }

    return enseigne;
  }

  async getZenditBalance() {
    return this.zenditGateway.getBalance();
  }

  async getESimCatalog() {
    return this.zenditGateway.eSimOffers();
  }

  async vouchersOffers() {
    return this.zenditGateway.vouchersOffers();
  }
}
