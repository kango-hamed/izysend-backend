import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class PaymentIntentsDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  amount: number;

  @IsNumber()
  @IsOptional()
  @ApiProperty()
  chargedAmount?: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  currency: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  country: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  receiverCountry?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  receiverCurrency?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  receiverOperateur: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  senderOperateur: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  user_msisdn: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  payFees?: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty()
  ref?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  fees: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  app_version: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  charge: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  passData: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  smsProvider: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  voucher: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  paymentLink?: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty()
  paymentLinkRef?: string;
}
