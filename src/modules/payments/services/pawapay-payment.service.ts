import { Injectable, Logger } from '@nestjs/common';
import { PawapayGateway } from '../../../gateways/pawapay.gateway';
import { IPaymentProvider, PaymentStatus } from '../interfaces/payment-provider.interface';

/**
 * Service de paiement Pawapay
 * Implémente l'interface IPaymentProvider pour Pawapay
 */
@Injectable()
export class PawapayPaymentService implements IPaymentProvider {
  private readonly logger = new Logger(PawapayPaymentService.name);
  readonly providerName = 'Pawapay';

  constructor(private readonly pawapayGateway: PawapayGateway) {}

  async initiatePayment(
    amount: number,
    currency: string,
    metadata?: Record<string, any>,
  ): Promise<string> {
    this.logger.log(`Initiating Pawapay payment: ${amount} ${currency}`);
    
    // TODO: Implémenter l'appel au gateway Pawapay
    // const transaction = await this.pawapayGateway.createTransaction(amount, currency, metadata);
    // return transaction.id;
    
    throw new Error('Pawapay payment not yet implemented');
  }

  async checkPaymentStatus(transactionId: string): Promise<PaymentStatus> {
    this.logger.log(`Checking Pawapay payment status: ${transactionId}`);
    
    // TODO: Implémenter la vérification du statut
    // const transaction = await this.pawapayGateway.getTransaction(transactionId);
    // return this.mapPawapayStatus(transaction.status);
    
    return PaymentStatus.PENDING;
  }

  async cancelPayment(transactionId: string): Promise<boolean> {
    this.logger.log(`Cancelling Pawapay payment: ${transactionId}`);
    
    // TODO: Implémenter l'annulation
    // await this.pawapayGateway.cancelTransaction(transactionId);
    
    return true;
  }
}
