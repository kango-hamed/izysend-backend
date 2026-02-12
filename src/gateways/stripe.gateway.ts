import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { StripeSessionPaymentDto } from './dto/stripe.dto';
 
@Injectable()
export class StripeGateway {
  private stripe: Stripe;

  constructor(private readonly configService: ConfigService) {
    this.stripe = new Stripe(this.configService.get('STRIPE_KEY') ?? '', {
      apiVersion: '2026-01-28.clover',
    });
  }

  async createPaymentIntent(payload: StripeSessionPaymentDto) {
    const session = await this.stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: payload.currency,
            product_data: {
              name: payload.name,
            },
            unit_amount: payload.unit_amount,
          },
          quantity: payload.quantity,
        },
      ],
      mode: 'payment',
      success_url:
        this.configService.get('STRIPE_SUCCESS_URL') ?? 'https://google.com',
      return_url:
        this.configService.get('STRIPE_CANCEL_URL') ?? 'https://dribbble.com',
    });
    return session;
  }
}
