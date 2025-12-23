import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CountriesService } from './countries.service';
import { ApiTags } from '@nestjs/swagger';
import { CreateCountryDto } from './dto/create-country.dto';

@ApiTags('Countries')
@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  findAll() {
    return this.countriesService.getAllCountries();
  }

  @Get('active')
  findAllActive() {
    return this.countriesService.getAllActiveCountries();
  }

  @Get('inactive')
  findAllInactive() {
    return this.countriesService.getAllInactiveCountries();
  }

  @Patch('enable/:country_id')
  enableCountry(@Param('country_id') country_id: string) {
    return this.countriesService.enableCountry(country_id);
  }

  @Patch('disable/:country_id')
  disabledCountry(@Param('country_id') country_id: string) {
    return this.countriesService.disabledCountry(country_id);
  }

  @Post()
  create(@Body() payload: CreateCountryDto) {
    return this.countriesService.create(payload);
  }
}
