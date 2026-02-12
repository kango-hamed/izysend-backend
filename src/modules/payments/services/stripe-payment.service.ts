import { Injectable, Logger } from '@nestjs/common';
import { StripeGateway } from '../../../gateways/stripe.gateway';
import { IPaymentProvider, PaymentStatus } from '../interfaces/payment-provider.interface';

/**
 * Service de paiement Stripe
 * Implémente l'interface IPaymentProvider pour Stripe
 */
@Injectable()
export class StripePaymentService implements IPaymentProvider {
  private readonly logger = new Logger(StripePaymentService.name);
  readonly providerName = 'Stripe';

  constructor(private readonly stripeGateway: StripeGateway) {}

  async initiatePayment(
    amount: number,
    currency: string,
    metadata?: Record<string, any>,
  ): Promise<string> {
    this.logger.log(`Initiating Stripe payment: ${amount} ${currency}`);

    const payload = {
      amount: amount,
      currency: currency,
      name: metadata?.productName || 'Top Up',
      quantity: metadata?.quantity ? Number(metadata.quantity) : 1,
      unit_amount: amount,
    };

    const session = await this.stripeGateway.createPaymentIntent(payload);
    
    if (session.url) {
      return session.url;
    }
    
    return session.id;
  }

  async checkPaymentStatus(transactionId: string): Promise<PaymentStatus> {
    this.logger.log(`Checking Stripe payment status: ${transactionId}`);
    
    // TODO: Implémenter la vérification du statut
    // const paymentIntent = await this.stripeGateway.retrievePaymentIntent(transactionId);
    // return this.mapStripeStatus(paymentIntent.status);
    
    return PaymentStatus.PENDING;
  }

  async cancelPayment(transactionId: string): Promise<boolean> {
    this.logger.log(`Cancelling Stripe payment: ${transactionId}`);
    
    // TODO: Implémenter l'annulation
    // await this.stripeGateway.cancelPaymentIntent(transactionId);
    
    return true;
  }
}
