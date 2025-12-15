import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

class Meta {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  source: string;
}

export class PayinBizaoDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  country_code: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  service?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  user_msisdn: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  amount: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  currency: string;

  @ApiProperty()
  @IsString()
  receiverNumber: string;

  @ApiProperty()
  @IsString()
  receiverOperator: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  channel: string;

  @ApiProperty()
  meta?: Meta;

  @ApiProperty()
  @IsOptional()
  @IsString()
  app_version?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  type?: string;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  schedule?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  payFees?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  charge?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  passData?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  merchantPayment?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  voucher?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  smsProvider?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsString()
  schedule_id?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  schedule_message?: string;
}
