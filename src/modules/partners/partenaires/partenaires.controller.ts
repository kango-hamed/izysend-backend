import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PartenairesService } from './partenaires.service';
import { CreatePartenaireDto } from './dto/create-partenaire.dto';

@ApiTags('Partenaires')
@Controller('partenaires')
export class PartenairesController {
  constructor(private readonly partenairesService: PartenairesService) {}

  @Get()
  findAll() {
    return this.partenairesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.partenairesService.findOne(id);
  }

  @Post()
  create(@Body() payload: CreatePartenaireDto) {
    return this.partenairesService.create(payload);
  }
}
