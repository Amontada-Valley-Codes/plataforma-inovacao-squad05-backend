import { Injectable } from '@nestjs/common';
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
            },
        });
    }

    async listByCompany(companyId: string) {
        return this.prisma.pOC.findMany({
            where: { companyId },
            include: { challenge: true, startup: true },
        });
    }

    async listByChallenge(challengeId: string) {
        return this.prisma.pOC.findMany({
            where: { challengeId },
            include: { startup: true },
        });
    }

    async update(id: string, dto: UpdatePOCDto) {
        return this.prisma.pOC.update({
            where: { id },
            data: dto,
        });
    }

    async getById(id: string) {
        return this.prisma.pOC.findUnique({
            where: { id },
            include: { challenge: true, startup: true, company: true },
        });
    }
}
