import { Bind, Body, Controller, Delete, Dependencies, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { validationPipe } from '../common/validation.pipe';
import { CreateJalurDto } from './dto/create-jalur.dto';
import { JalursService } from './jalurs.service';

@Controller('jalurs')
@Dependencies(JalursService)
export class JalursController {
  constructor(jalursService) {
    this.jalursService = jalursService;
  }

  @Get()
  findAll() {
    return this.jalursService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return this.jalursService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @Bind(Body(validationPipe(CreateJalurDto)))
  create(body) {
    return this.jalursService.create(body);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Param('id'), Body())
  update(id, body) {
    return this.jalursService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Param('id'))
  remove(id) {
    return this.jalursService.remove(id);
  }
}
