import { Module } from '@nestjs/common';
import { BonsModule } from './bons/bons.module';
import { OrdersModule as OrdersSubModule } from './orders/orders.module';

/**
 * Module Orders - Gestion des commandes et bons
 * 
 * Regroupe :
 * - Orders : Gestion des commandes
 * - Bons : Gestion des bons d'achat
 */
@Module({
  imports: [OrdersSubModule, BonsModule],
  exports: [OrdersSubModule, BonsModule],
})
export class OrdersModule {}
