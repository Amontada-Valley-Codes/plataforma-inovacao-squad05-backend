import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';

@Injectable()
export class CompaniesService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateCompanyDto) {
        if (!dto?.name) throw new BadRequestException('Nome da empresa obrigatório');
        return this.prisma.company.create({ data: { name: dto.name } });
    }

    async findAll() {
        return this.prisma.company.findMany();
    }

    async findOne(id: string) {
        const empresaFinded = await this.prisma.company.findUnique({ where: { id } });
        if (!empresaFinded) throw new NotFoundException('Empresa não encontrada');
        return empresaFinded;
    }
}
