import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ description: 'ID de l\'enseigne' })
  @IsUUID()
  @IsNotEmpty()
  enseigneId: string;

  @ApiProperty({ description: 'Montant de la commande' })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ description: 'Devise (ex: XOF, EUR)', default: 'XOF' })
  @IsString()
  @IsNotEmpty()
  currency: string;

  @ApiProperty({ description: 'ID du produit (sku, code...)', required: false })
  @IsString()
  @IsOptional()
  productId?: string;

  @ApiProperty({ description: 'Métadonnées additionnelles', required: false })
  @IsOptional()
  metadata?: Record<string, any>;
}
