import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Docente } from '../entities/docentes.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateDocenteDto } from '../dto/docentes.dto';
import { UpdateDocenteDto } from '../dto/update-docente.dto';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class DocentesService {
  constructor(
    @InjectRepository(Docente)
    private readonly docenteRepo: Repository<Docente>,
    private readonly dataSource: DataSource,
  ) {}
  async getAll() {
    const rows = this.dataSource
      .getRepository(Docente)
      .createQueryBuilder('docente')
      .where('docente.id is not null');
    return await rows.getMany();
  }
  async getOne(id: number) {
    const row = await this.docenteRepo.findOne({ where: { id: id } });

    if (!row) {
      throw new RpcException(`No se encuentra el docente con id:#${id}`);
    }

    return row;
  }

  async create(docenteDto: CreateDocenteDto) {
    try {
      const docente = this.docenteRepo.create(docenteDto);

      return await this.docenteRepo.save(docente);
    } catch (error) {
      console.log(error);
    }
  }

  async update(id: number, data: UpdateDocenteDto) {
    const result = await this.docenteRepo.update(id, data);

    if (!result.affected) {
      throw new RpcException('Docente no encontrado');
    }

    return this.docenteRepo.findOneBy({ id });
  }

  async delete(id: number) {
    const row = await this.getOne(id);

    await this.docenteRepo.remove(row);

    return {
      message: `Docente con id ${id} eliminado correctamente`,
    };
  }
}
