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
    this.logger.log(`Initiating Zendit payment (topup): ${amount} ${currency}`);

    // Validation des métadonnées requises
    if (!metadata?.offerId || !metadata?.recipientPhoneNumber) {
      throw new Error(
        'Zendit requires offerId and recipientPhoneNumber in metadata',
      );
    }

    // L'ID de transaction doit être unique pour chaque tentative
    const clientTransactionId = metadata.transactionId || `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const response = await this.zenditGateway.topup({
      offerId: metadata.offerId,
      recipientPhoneNumber: metadata.recipientPhoneNumber,
      transactionId: clientTransactionId,
    });
    
    return response.transactionId;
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
