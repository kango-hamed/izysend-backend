import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CashoutBizaoDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  currency: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  service?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  receiverCurrency?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  order_id: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  fees: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  amount: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  state: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  return_url: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  cancel_url: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  reference: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  operator?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  country: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  receiverCountry?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  senderOperateur: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  receiverOperateur: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  receiverNumber: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  user_msisdn?: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  channel: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  payFees?: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty()
  otp_code: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  charge?: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  passData?: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  merchantPayment?: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  voucher?: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  rechargesms?: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  schedule?: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty()
  message?: string;

  @IsOptional()
  @ApiProperty()
  dateOperation?: Date;

  @IsNumber()
  @IsOptional()
  @ApiProperty()
  passDataProductId?: number;

  @IsNumber()
  @IsOptional()
  @ApiProperty()
  voucherOperateurId?: number;

  @IsNumber()
  @IsOptional()
  @ApiProperty()
  card?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  smsProvider?: boolean;

  @IsBoolean()
  @IsOptional()
  @ApiProperty()
  paymentLink?: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty()
  promoCode?: string;
}
