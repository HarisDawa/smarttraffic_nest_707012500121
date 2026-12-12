import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Jalur } from '../jalurs/jalur.entity';
import { Insiden } from './insiden.entity';
import { InsidensController } from './insidens.controller';
import { InsidensService } from './insidens.service';

@Module({
  imports: [TypeOrmModule.forFeature([Insiden, Jalur]), AuthModule],
  controllers: [InsidensController],
  providers: [InsidensService],
})
export class InsidensModule {}
