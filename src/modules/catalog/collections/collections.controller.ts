import { Controller, Post } from '@nestjs/common';
import { CollectionsService } from './collections.service';
import { PawapayPayinDto } from 'src/gateways/dto/pawapay.dto';
import { StripeSessionPaymentDto } from 'src/gateways/dto/stripe.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Collections')
@Controller('collections')
export class CollectionsController {
  constructor(private readonly collectionsService: CollectionsService) {}

  @Post('collect-mobile-money')
  async collectMobileMoney(payload: PawapayPayinDto) {
    const response = await this.collectionsService.collectMobileMoney(payload);
    return response;
  }

  @Post('collect-card')
  async collectCard(payload: StripeSessionPaymentDto) {
    const response = await this.collectionsService.collectCard(payload);
    return response;
  }
}
