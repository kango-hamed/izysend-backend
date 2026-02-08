import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, Min } from 'class-validator';
import { PaymentProviderType } from '../interfaces/payment-provider.interface';

/**
 * DTO pour initier un paiement
 */
export class InitiatePaymentDto {
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  amount: number;

  @IsString()
  @IsNotEmpty()
  currency: string;

  @IsEnum(PaymentProviderType)
  @IsNotEmpty()
  provider: PaymentProviderType;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}

/**
 * DTO pour vérifier le statut d'un paiement
 */
export class CheckPaymentStatusDto {
  @IsString()
  @IsNotEmpty()
  transactionId: string;

  @IsEnum(PaymentProviderType)
  @IsNotEmpty()
  provider: PaymentProviderType;
}
