import { Module } from '@nestjs/common';
import { PawapayGateway } from '../../../gateways/pawapay.gateway';
import { StripeGateway } from '../../../gateways/stripe.gateway';
import { CollectionsController } from './collections.controller';
import { CollectionsService } from './collections.service';

@Module({
  controllers: [CollectionsController],
  providers: [CollectionsService, PawapayGateway, StripeGateway],
})
export class CollectionsModule {}
