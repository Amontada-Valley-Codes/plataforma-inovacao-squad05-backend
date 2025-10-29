import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePOCDto } from './dto/create-poc.dto';
import { UpdatePOCDto } from './dto/update-poc.dto';

@Injectable()
export class POCsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreatePOCDto, companyId: string) {
        return this.prisma.pOC.create({
            data: {
                ...dto,
                companyId,
            },include: {
                challenge: { select: { title: true } },
                company: { select: { name: true } },
            }
        });
    }

    async listByCompany(companyId: string) {
        return this.prisma.pOC.findMany({
            where: { companyId },
            include: { challenge: true, startup: true },
        });
    }

    async listByChallenge(challengeId: string, companyId: string) {
        return this.prisma.pOC.findMany({
            where: {
                challengeId,
                companyId, // Garante que só vemos POCs da empresa do usuário
            },
            include: { startup: true },
        });
    }

    async getById(id: string, companyId: string) {
        const poc = await this.prisma.pOC.findUnique({
            where: { id },
            include: { challenge: true, startup: true, company: true },
        });

        if (!poc) throw new NotFoundException('POC não encontrada');
        if (poc.companyId !== companyId)
            throw new ForbiddenException('Acesso negado a POC de outra empresa');

        return poc;
    }

    async update(id: string, dto: UpdatePOCDto, companyId: string) {
        const poc = await this.getById(id, companyId); // Garante validação de empresa
        return this.prisma.pOC.update({
            where: { id },
            data: dto,
        });
    }

    async delete(id: string, companyId: string) {
        const poc = await this.getById(id, companyId);
        return this.prisma.pOC.delete({
            where: { id },
        });
    }



}
