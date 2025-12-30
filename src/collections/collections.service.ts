import { Injectable, Post } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PawapayPayinDto } from 'src/gateways/dto/pawapay.dto';
import { StripeSessionPaymentDto } from 'src/gateways/dto/stripe.dto';
import { PawapayGateway } from 'src/gateways/pawapay.gateway';
import { StripeGateway } from 'src/gateways/stripe.gateway';

@Injectable()
export class CollectionsService {
  constructor(
    private readonly configService: ConfigService,
    private readonly pawapayGateway: PawapayGateway,
    private readonly stripeGateway: StripeGateway,
  ) {}

  async collectMobileMoney(payload: PawapayPayinDto) {
    const response = await this.pawapayGateway.processPayin(payload);
    return response;
  }

  @Post('collect-card')
  async collectCard(payload: StripeSessionPaymentDto) {
    const response = await this.stripeGateway.createPaymentIntent(payload);
    return response;
  }
}
