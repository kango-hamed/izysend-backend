import { BadRequestException, Injectable } from '@nestjs/common';
import { InitiatePaymentDto } from './dto/payment.dto';
import { IPaymentProvider, PaymentProviderType, PaymentStatus } from './interfaces/payment-provider.interface';
import { PawapayPaymentService } from './services/pawapay-payment.service';
import { StripePaymentService } from './services/stripe-payment.service';
import { ZenditPaymentService } from './services/zendit-payment.service';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly stripeService: StripePaymentService,
    private readonly pawapayService: PawapayPaymentService,
    private readonly zenditService: ZenditPaymentService,
  ) {}

  private getProvider(type: PaymentProviderType): IPaymentProvider {
    switch (type) {
      case PaymentProviderType.STRIPE:
        return this.stripeService;
      case PaymentProviderType.PAWAPAY:
        return this.pawapayService;
      case PaymentProviderType.ZENDIT:
        return this.zenditService;
      default:
        throw new BadRequestException(`Provider ${type} not supported`);
    }
  }

  async initiatePayment(dto: InitiatePaymentDto): Promise<string> {
    const provider = this.getProvider(dto.provider);
    return provider.initiatePayment(dto.amount, dto.currency, dto.metadata);
  }

  async checkPaymentStatus(transactionId: string, providerType: PaymentProviderType): Promise<PaymentStatus> {
    const provider = this.getProvider(providerType);
    return provider.checkPaymentStatus(transactionId);
  }

  async cancelPayment(transactionId: string, providerType: PaymentProviderType): Promise<boolean> {
    const provider = this.getProvider(providerType);
    return provider.cancelPayment(transactionId);
  }
}
