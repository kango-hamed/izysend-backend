import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CountriesModule } from 'src/countries/countries.module';
import { ZenditGateway } from 'src/gateways/zendit.gateway';
import { CategoriesModule } from 'src/modules/catalog/categories/categories.module';
import { EnseignesController } from './enseignes.controller';
import { EnseignesService } from './enseignes.service';
import { Enseigne } from './entities/enseignes.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Enseigne]),
    CategoriesModule,
    CountriesModule,
  ],
  controllers: [EnseignesController],
  providers: [EnseignesService, ZenditGateway],
})
export class EnseignesModule {}
