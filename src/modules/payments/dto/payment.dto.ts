import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, Min } from 'class-validator';
import { PaymentProviderType } from '../interfaces/payment-provider.interface';

/**
 * DTO pour initier un paiement
 */
export class InitiatePaymentDto {
  @ApiProperty({ description: 'Montant du paiement', minimum: 1 })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ description: 'Devise du paiement', example: 'XOF' })
  @IsString()
  @IsNotEmpty()
  currency: string;

  @ApiProperty({ description: 'Prestataire de paiement', enum: PaymentProviderType })
  @IsEnum(PaymentProviderType)
  @IsNotEmpty()
  provider: PaymentProviderType;

  @ApiProperty({ description: 'Métadonnées optionnelles', required: false })
  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}

/**
 * DTO pour vérifier le statut d'un paiement
 */
export class CheckPaymentStatusDto {
  @ApiProperty({ description: 'Identifiant de la transaction' })
  @IsString()
  @IsNotEmpty()
  transactionId: string;

  @ApiProperty({ description: 'Prestataire de paiement', enum: PaymentProviderType })
  @IsEnum(PaymentProviderType)
  @IsNotEmpty()
  provider: PaymentProviderType;
}
