import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { EnseignePrice } from '../interfaces/enseigne-price.interface';

export class CreateEnseigneDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  partenaireId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  countryId: string;

  @IsArray()
  @IsNotEmpty()
  @ApiProperty()
  categoryIds: string[];

  @IsString()
  @IsOptional()
  @ApiProperty()
  logo: string;

  @IsArray()
  @IsNotEmpty()
  @ApiProperty()
  prices: EnseignePrice[];
}
