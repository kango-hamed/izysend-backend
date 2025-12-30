import { Module } from '@nestjs/common';
import { EnseignesController } from './enseignes.controller';
import { EnseignesService } from './enseignes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Enseigne } from './entities/enseignes.entity';
import { CategoriesModule } from 'src/categories/categories.module';
import { CountriesModule } from 'src/countries/countries.module';
import { ZenditGateway } from 'src/gateways/zendit.gateway';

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
