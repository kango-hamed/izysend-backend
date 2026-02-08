/**
 * Interface commune pour tous les fournisseurs de paiement
 * Permet une abstraction des différents gateways (Stripe, Pawapay, Zendit)
 */
export interface IPaymentProvider {
  /**
   * Nom du fournisseur de paiement
   */
  readonly providerName: string;

  /**
   * Initier un paiement
   * @param amount Montant en centimes
   * @param currency Code de la devise (USD, EUR, etc.)
   * @param metadata Métadonnées additionnelles
   * @returns ID de la transaction
   */
  initiatePayment(
    amount: number,
    currency: string,
    metadata?: Record<string, any>,
  ): Promise<string>;

  /**
   * Vérifier le statut d'un paiement
   * @param transactionId ID de la transaction
   * @returns Statut du paiement
   */
  checkPaymentStatus(transactionId: string): Promise<PaymentStatus>;

  /**
   * Annuler un paiement
   * @param transactionId ID de la transaction
   * @returns Confirmation d'annulation
   */
  cancelPayment(transactionId: string): Promise<boolean>;
}

/**
 * Statut d'un paiement
 */
export enum PaymentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

/**
 * Type de fournisseur de paiement
 */
export enum PaymentProviderType {
  STRIPE = 'STRIPE',
  PAWAPAY = 'PAWAPAY',
  ZENDIT = 'ZENDIT',
}
