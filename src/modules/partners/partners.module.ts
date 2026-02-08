import { Module } from '@nestjs/common';
import { EnseignesModule } from './enseignes/enseignes.module';
import { PartenairesModule } from './partenaires/partenaires.module';

/**
 * Module Partners - Gestion des partenaires commerciaux
 * 
 * Regroupe :
 * - Enseignes : Gestion des enseignes partenaires
 * - Partenaires : Données des partenaires
 */
@Module({
  imports: [EnseignesModule, PartenairesModule],
  exports: [EnseignesModule, PartenairesModule],
})
export class PartnersModule {}
