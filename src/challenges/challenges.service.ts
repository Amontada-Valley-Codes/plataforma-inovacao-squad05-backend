import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { Challenge } from '@prisma/client';

@Injectable()
export class ChallengesService {
    constructor(private prisma: PrismaService) { }


    async create(dto: CreateChallengeDto, companyId: string, userId: string) {
        const start = new Date(dto.startDate);
        const end = new Date(dto.endDate);

        if (end <= start) {
            throw new BadRequestException('Data de fim deve ser posterior à data de início');
        }

        return this.prisma.challenge.create({
            data: {
                title: dto.title,
                description: dto.description,
                objectives: dto.objectives,
                area: dto.area,
                benefits: dto.benefits,
                startDate: start,
                endDate: end,
                isPublic: dto.isPublic,
                status: dto.status || 'DRAFT',
                companyId,
                createdById: userId,
            },
            include: {
                createdBy: {
                    select: {
                        name: true,
                    },
                },
            },
        });
    }


    async findAll(companyId: string) {
        return this.prisma.challenge.findMany({
            where: { companyId },
            select: {
                id: true,
                title: true,
                description: true,
                objectives: true,
                area: true,
                benefits: true,
                status: true,
                endDate: true,
                startDate: true,
                isPublic: true,
                createdBy: {
                    select: {
                        name: true,
                    },
                },
            },
            orderBy: { endDate: 'asc' },
        });
    }

    async findOne(id: string, companyId: string) {
        const chall = await this.prisma.challenge.findFirst({
            where: { id, companyId },
            include: {
                ideas: {
                    select: { id: true, title: true, status: true, createdAt: true },
                    orderBy: { createdAt: 'desc' },
                },
                createdBy: {
                    select: {
                        name: true,
                    },
                },
            },
        });

        if (!chall) throw new BadRequestException('Desafio não encontrado ou acesso negado');
        return chall;
    }

    async update(id: string, dto: UpdateChallengeDto, companyId: string) {
        const data: any = { ...dto };
        if (dto.startDate) data.startDate = new Date(dto.startDate);
        if (dto.endDate) data.endDate = new Date(dto.endDate);

        const res = await this.prisma.challenge.updateMany({
            where: { id, companyId },
            data,
        });

        if (res.count === 0) throw new BadRequestException('Desafio não encontrado ou acesso negado');
        return { updated: res.count };
    }

    async remove(id: string, companyId: string) {
        // 1️⃣ Deleta votos das ideias vinculadas ao desafio
        await this.prisma.vote.deleteMany({
            where: {
                idea: {
                    challengeId: id,
                },
            },
        });

        // 2️⃣ Deleta comentários das ideias vinculadas ao desafio
        await this.prisma.comment.deleteMany({
            where: {
                idea: {
                    challengeId: id,
                },
            },
        });

        // 3️⃣ Deleta ideias do desafio
        await this.prisma.idea.deleteMany({
            where: { challengeId: id },
        });

        // 4️⃣ Deleta POCs e Matches
        await this.prisma.pOC.deleteMany({
            where: { challengeId: id },
        });

        await this.prisma.match.deleteMany({
            where: { challengeId: id },
        });

        // 5️⃣ Finalmente, deleta o desafio
        const res = await this.prisma.challenge.deleteMany({
            where: { id, companyId },
        });

        if (res.count === 0)
            throw new BadRequestException('Desafio não encontrado ou acesso negado');

        return { deleted: res.count };
    }


    async getSuggestedStartups(challengeId: string) {
        const challenge = await this.prisma.challenge.findUnique({ where: { id: challengeId } })
        if (!challenge) throw new Error("Desafio não encontrado");

        return this.prisma.startup.findMany({
            where: {
                OR: [
                    { segment: { contains: challenge.area, mode: 'insensitive' } },
                    { technologies: { has: challenge.area } }
                ]
            },
            take: 5
        })
    }

    async getLastChallenge(companyId: string) {
        const challenge = await this.prisma.challenge.findFirst({
            where: { companyId },
            orderBy: { createdAt: 'desc' }, // pega o último criado
            include: {
                createdBy: { select: { id: true, name: true } }, // info de quem criou
                ideas: {
                    select: { id: true, title: true, status: true, createdAt: true },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        if (!challenge) {
            throw new BadRequestException('Nenhum desafio encontrado para sua empresa');
        }

        return challenge;
    }

    async getNextChallenge(companyId: string, lastId?: string) {
        const where: any = { companyId };

        // Se enviou lastId, pegamos desafios criados antes desse id (ordem decrescente)
        if (lastId) {
            const lastChallenge = await this.prisma.challenge.findUnique({ where: { id: lastId } });
            if (!lastChallenge) throw new BadRequestException('Desafio anterior não encontrado');

            where.createdAt = { lt: lastChallenge.createdAt }; // pega só desafios mais antigos
        }

        const nextChallenge = await this.prisma.challenge.findFirst({
            where,
            orderBy: { createdAt: 'desc' }, // do mais recente pro mais antigo
            include: {
                createdBy: { select: { id: true, name: true } },
                ideas: {
                    select: { id: true, title: true, status: true, createdAt: true },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        if (!nextChallenge) throw new BadRequestException('Nenhum desafio encontrado');

        return nextChallenge;
    }

    async getChallengesIsPublic(): Promise<Challenge[]> {
        return this.prisma.challenge.findMany({
            where: {
                isPublic: true,
            },
            include: {
                createdBy: { select: { name: true } },
                company: { select: { name: true } },
            }
        });
    }

    async getChallengeById(id: string): Promise<Challenge | null> {
        return this.prisma.challenge.findUnique({ where: { id } });
    }
}
