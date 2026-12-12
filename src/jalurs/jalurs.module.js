import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Jalur } from './jalur.entity';
import { JalursController } from './jalurs.controller';
import { JalursService } from './jalurs.service';

@Module({
  imports: [TypeOrmModule.forFeature([Jalur]), AuthModule],
  controllers: [JalursController],
  providers: [JalursService],
  exports: [TypeOrmModule],
})
export class JalursModule {}
