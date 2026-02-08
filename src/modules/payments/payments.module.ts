import { Module } from '@nestjs/common';
import { PawapayGateway } from '../../gateways/pawapay.gateway';
import { StripeGateway } from '../../gateways/stripe.gateway';
import { ZenditGateway } from '../../gateways/zendit.gateway';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { PawapayPaymentService } from './services/pawapay-payment.service';
import { StripePaymentService } from './services/stripe-payment.service';
import { ZenditPaymentService } from './services/zendit-payment.service';

@Module({
  controllers: [PaymentsController],
  providers: [
    PaymentsService,
    StripePaymentService,
    PawapayPaymentService,
    ZenditPaymentService,
    // Gateways providers needed by services
    StripeGateway,
    PawapayGateway,
    ZenditGateway,
  ],
  exports: [PaymentsService],
})
export class PaymentsModule {}
