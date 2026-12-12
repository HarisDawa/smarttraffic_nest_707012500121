import {
  Bind,
  Body,
  Controller,
  Delete,
  Dependencies,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { resolve } from 'node:path';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { validationPipe } from '../common/validation.pipe';
import { CreateInsidenDto } from './dto/create-insiden.dto';
import { UpdateInsidenDto } from './dto/update-insiden.dto';
import { InsidensService } from './insidens.service';
import { insidenFotoOptions, validateFotoSize } from './upload.config';

@Controller('insidens')
@Dependencies(InsidensService)
export class InsidensController {
  constructor(insidensService) {
    this.insidensService = insidensService;
  }

  @Get()
  findAll() {
    return this.insidensService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return this.insidensService.findOne(id);
  }

  @Get(':id/foto')
  @Bind(Param('id'), Res())
  async showFoto(id, response) {
    const ins = await this.insidensService.findFoto(id);
    response.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(ins.foto_name)}"`);
    return response.sendFile(resolve(ins.foto_path));
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', insidenFotoOptions))
  @Bind(Req(), Body(validationPipe(CreateInsidenDto)), UploadedFile())
  create(request, body, file) {
    validateFotoSize(file);
    return this.insidensService.create(body, request.user.sub, file);
  }

  @Post(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', insidenFotoOptions))
  @Bind(Req(), Param('id'), Body(validationPipe(UpdateInsidenDto)), UploadedFile())
  updateFromForm(request, id, body, file) {
    validateFotoSize(file);
    return this.insidensService.update(id, body, request.user.sub, file);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', insidenFotoOptions))
  @Bind(Req(), Param('id'), Body(validationPipe(UpdateInsidenDto)), UploadedFile())
  update(request, id, body, file) {
    validateFotoSize(file);
    return this.insidensService.update(id, body, request.user.sub, file);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Param('id'))
  remove(request, id) {
    return this.insidensService.remove(id, request.user.sub);
  }
}
