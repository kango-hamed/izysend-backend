import { Injectable } from '@nestjs/common';
import { Partenaire } from './entities/partenaire.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePartenaireDto } from './dto/create-partenaire.dto';

@Injectable()
export class PartenairesService {
  constructor(
    @InjectRepository(Partenaire)
    private readonly repository: Repository<Partenaire>,
  ) {}

  async create(payload: CreatePartenaireDto): Promise<Partenaire> {
    return this.repository.save(payload);
  }

  async findAll(): Promise<Partenaire[]> {
    return this.repository.find();
  }

  async findOne(id: string): Promise<Partenaire> {
    const partenaire = await this.repository.findOne({
      where: { id },
      relations: ['enseignes'],
    });
    if (!partenaire) {
      throw new Error('Partenaire not found');
    }
    return partenaire;
  }
}
