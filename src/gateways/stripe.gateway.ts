import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as dotenv from 'dotenv';
import Stripe from 'stripe';
import { StripeSessionPaymentDto } from './dto/stripe.dto';

dotenv.config();
 
const stripe = new Stripe(process.env.STRIPE_KEY ?? '');
console.log(stripe);

@Injectable()
export class StripeGateway {
  constructor(private readonly configService: ConfigService) {}

  async createPaymentIntent(payload: StripeSessionPaymentDto) {
    const session = await stripe.checkout.sessions.create({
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
      success_url: 'https://google.com',
      return_url: 'https://dribbble.com',
    });
    return session;
  }
}
