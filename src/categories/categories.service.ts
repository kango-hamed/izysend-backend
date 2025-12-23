import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { In, Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly repository: Repository<Category>,
  ) {}

  async create(payload: CreateCategoryDto): Promise<Category> {
    return this.repository.save(payload);
  }

  async findAll(): Promise<Category[]> {
    return this.repository.find();
  }

  async findByIds(ids: string[]): Promise<Category[]> {
    if (!ids || ids.length === 0) {
      return [];
    }

    const categories = await this.repository.find({
      where: {
        id: In(ids),
      },
    });

    if (categories.length !== ids.length) {
      throw new BadRequestException(
        'Une ou plusieurs catégories sont invalides',
      );
    }

    return categories;
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.repository.findOne({
      where: { id },
      relations: ['enseignes'],
    });
    if (!category) {
      throw new Error('Category not found');
    }
    return category;
  }
}
