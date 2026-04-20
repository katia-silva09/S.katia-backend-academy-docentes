import { Controller } from '@nestjs/common';
import { DocentesService } from '../services/docentes.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateDocenteDto } from '../dto/docentes.dto';

@Controller('docentes')
export class DocentesController {
  constructor(private readonly docenteServices: DocentesService) {}

  @MessagePattern({ cmd: 'getAll_docentes' })
  async getAll() {
    const rows = await this.docenteServices.getAll();
    const datos = {
      data: rows,
      count: rows.length,
    };
    return datos;
  }

  @MessagePattern({ cmd: 'create_docente' })
  async create(@Payload() docenteDto: CreateDocenteDto) {
    const docente = await this.docenteServices.create(docenteDto);

    const datos = {
      data: docente,
      message: 'Docente agregado con exito',
    };

    return datos;
  }
}
