import { Injectable, Logger } from '@nestjs/common';
import { ZenditGateway } from '../../../gateways/zendit.gateway';
import { IPaymentProvider, PaymentStatus } from '../interfaces/payment-provider.interface';

/**
 * Service de paiement Zendit
 * Implémente l'interface IPaymentProvider pour Zendit
 */
@Injectable()
export class ZenditPaymentService implements IPaymentProvider {
  private readonly logger = new Logger(ZenditPaymentService.name);
  readonly providerName = 'Zendit';

  constructor(private readonly zenditGateway: ZenditGateway) {}

  async initiatePayment(
    amount: number,
    currency: string,
    metadata?: Record<string, any>,
  ): Promise<string> {
    this.logger.log(`Initiating Zendit payment: ${amount} ${currency}`);
    
    // TODO: Implémenter l'appel au gateway Zendit
    // const transaction = await this.zenditGateway.createTransaction(amount, currency, metadata);
    // return transaction.id;
    
    throw new Error('Zendit payment not yet implemented');
  }

  async checkPaymentStatus(transactionId: string): Promise<PaymentStatus> {
    this.logger.log(`Checking Zendit payment status: ${transactionId}`);
    
    // TODO: Implémenter la vérification du statut
    // const transaction = await this.zenditGateway.getTransaction(transactionId);
    // return this.mapZenditStatus(transaction.status);
    
    return PaymentStatus.PENDING;
  }

  async cancelPayment(transactionId: string): Promise<boolean> {
    this.logger.log(`Cancelling Zendit payment: ${transactionId}`);
    
    // TODO: Implémenter l'annulation
    // await this.zenditGateway.cancelTransaction(transactionId);
    
    return true;
  }
}
