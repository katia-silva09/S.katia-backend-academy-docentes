import { Controller, ParseIntPipe } from '@nestjs/common';
import { DocentesService } from '../services/docentes.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateDocenteDto } from '../dto/docentes.dto';
import { UpdateDocenteDto } from '../dto/update-docente.dto';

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
  @MessagePattern({ cmd: 'get_docente_by_id' })
  async getOne(@Payload() id: number) {
    const rows = await this.docenteServices.getOne(id);

    return {
      data: rows,
      message: 'Docente encontrado correctamente',
    };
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
  @MessagePattern({ cmd: 'update_docente' })
  async update(@Payload() payload: { id: number; data: UpdateDocenteDto }) {
    const docente = await this.docenteServices.update(payload.id, payload.data);

    return {
      data: docente,
      message: 'Docente actualizado con éxito',
    };
  }

  @MessagePattern({ cmd: 'remove_docente' })
  remove(@Payload(ParseIntPipe) id: number) {
    return this.docenteServices.delete(id);
  }
}
