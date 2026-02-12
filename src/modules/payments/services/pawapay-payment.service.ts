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

    // Validation sommaire des métadonnées requises
    if (!metadata?.phoneNumber || !metadata?.provider) {
      throw new Error(
        'Pawapay requires phoneNumber and provider in metadata',
      );
    }

    const payload = {
      amount: amount.toString(),
      currency,
      phoneNumber: metadata.phoneNumber,
      provider: metadata.provider,
      customerMessage: metadata?.customerMessage,
      email: metadata?.email,
      preAuthorisationCode: metadata?.preAuthorisationCode,
    };

    const transaction = await this.pawapayGateway.processPayin(payload);
    
    // Pawapay retourne un tableau de status ou un objet deposit selon le cas,
    // mais ici on suppose que processPayin retourne la réponse de création de dépôt.
    // L'API v2 retourne généralement un `depositId` dans la réponse.
    return transaction.depositId || transaction.id || 'PENDING';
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
