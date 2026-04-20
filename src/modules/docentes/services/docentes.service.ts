import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Docente } from '../entities/docentes.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateDocenteDto } from '../dto/docentes.dto';

@Injectable()
export class DocentesService {
  constructor(
    @InjectRepository(Docente)
    private readonly docenteRepo: Repository<Docente>,
    private readonly dataSource: DataSource,
  ) {}

  async create(docenteDto: CreateDocenteDto) {
    try {
      const docente = this.docenteRepo.create(docenteDto);

      return await this.docenteRepo.save(docente);
    } catch (error) {
      console.log(error);
    }
  }
}
