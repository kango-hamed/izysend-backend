export interface PaymentAggregator {
  //payment
  processPayin(payin: any): Promise<any>;
  //transfer
  processPayout(payout: any, intent?: any): Promise<any>;
  checkTransaction(transactionId: string): Promise<any>;
}
