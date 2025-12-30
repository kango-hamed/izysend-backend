import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class PawapayPayinDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  provider: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  amount: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  currency: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  preAuthorisationCode?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  customerMessage?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  email?: string;
}

export class PredictProviderDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  phoneNumber: string;
}

export interface PredictProviderResponse {
  country: string;
  provider: string;
  phoneNumber: string;
}
