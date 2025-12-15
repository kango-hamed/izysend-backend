import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { CountryCurrencyEnum, CountryStatusEnum } from '../enums/country.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCountryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  code: string;

  @IsEnum(CountryCurrencyEnum)
  currency: CountryCurrencyEnum;

  @IsEnum(CountryStatusEnum)
  @IsNotEmpty()
  @ApiProperty()
  status: CountryStatusEnum;
}
