import { Module } from '@nestjs/common';
import { CollectionsController } from './collections.controller';
import { CollectionsService } from './collections.service';
import { PawapayGateway } from 'src/gateways/pawapay.gateway';
import { StripeGateway } from 'src/gateways/stripe.gateway';

@Module({
  controllers: [CollectionsController],
  providers: [CollectionsService, PawapayGateway, StripeGateway],
})
export class CollectionsModule {}
