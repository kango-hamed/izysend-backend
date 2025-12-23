import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EnseignesService } from './enseignes.service';
import { ApiTags } from '@nestjs/swagger';
import { CreateEnseigneDto } from './dto/create-enseigne.dto';

@ApiTags('Enseignes')
@Controller('enseignes')
export class EnseignesController {
  constructor(private readonly enseignesService: EnseignesService) {}

  @Get()
  findAll() {
    return this.enseignesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.enseignesService.findById(id);
  }

  @Post()
  create(@Body() payload: CreateEnseigneDto) {
    return this.enseignesService.create(payload);
  }
}
