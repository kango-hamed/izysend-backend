import { Module } from '@nestjs/common';
import { PartenairesController } from './partenaires.controller';
import { PartenairesService } from './partenaires.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Partenaire } from './entities/partenaire.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Partenaire])],
  controllers: [PartenairesController],
  providers: [PartenairesService],
  exports: [PartenairesService],
})
export class PartenairesModule {}
