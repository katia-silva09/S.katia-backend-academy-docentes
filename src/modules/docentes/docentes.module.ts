import { Module } from '@nestjs/common';
import { DocentesController } from './controllers/docentes.controller';
import { DocentesService } from './services/docentes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Docente } from './entities/docentes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Docente])],
  controllers: [DocentesController],
  providers: [DocentesService],
})
export class DocentesModule {}
