import { ConfigService } from '@nestjs/config';
import { PaymentAggregator } from '../interfaces/payment-aggregator.interface';

export class Pawapay implements PaymentAggregator {
  constructor(private readonly configService: ConfigService) {}
  async processPayin(payin: any): Promise<any> {
    const url = this.configService.get<string>('PAWAPAY_SANDBOX_URL');
    const token = this.configService.get<string>('PAWAPAY_TOKEN');
    const headers = {
      'Content-Type': 'application/json',
      Authorization: token,
    };
  }

  async processPayout(payout: any, intent?: any): Promise<any> {}

  async checkTransaction(transactionId: string): Promise<any> {}
}
