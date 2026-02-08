import { Module } from '@nestjs/common';
import { CategoriesModule } from './categories/categories.module';
import { CollectionsModule } from './collections/collections.module';

/**
 * Module Catalog - Gestion du catalogue de produits
 * 
 * Regroupe :
 * - Categories : Gestion des catégories de produits
 * - Collections : Gestion des collections de produits
 */
@Module({
  imports: [CategoriesModule, CollectionsModule],
  exports: [CategoriesModule, CollectionsModule],
})
export class CatalogModule {}
