import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { UpdateIdeaStatusDto } from './dto/update-idea-status.dto';
import { UpdateIdeaDto } from './dto/update-idea.dto';

@Injectable()
export class IdeasService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateIdeaDto, userId: string, companyId: string) {
        const chal = await this.prisma.challenge.findUnique({ where: { id: dto.challengeId } });
        if (!chal || chal.companyId !== companyId) throw new BadRequestException('Desafio inválido ou não pertence à sua empresa');

        return this.prisma.idea.create({
            data: {
                title: dto.title,
                description: dto.description,
                challengeId: dto.challengeId,
                companyId,
                status: 'GENERATION',
                createdById: userId,
            }, include: {
                createdBy:
                {
                    select:
                        { name: true }
                }
            }
        });
    }

    async findAllByCompany(companyId: string) {
        return this.prisma.idea.findMany({
            where: { companyId },
            include: {
                comments: { include: { user: { select: { id: true, email: true, name: true } } } },
                votes: { select: { userId: true } },
                challenge: { select: { id: true, title: true } },
                createdBy: { select: { id: true, email: true, name: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findByChallenge(challengeId: string, companyId: string) {
        return this.prisma.idea.findMany({
            where: { challengeId, companyId },
            include: {
                comments: { include: { user: { select: { id: true, email: true, name: true } } } },
                votes: true,
                createdBy: { select: { id: true, email: true, name: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async kanban(companyId: string, challengeId?: string) {
        const where: any = { companyId };
        if (challengeId) where.challengeId = challengeId;

        const ideas = await this.prisma.idea.findMany({
            where,
            include: {
                comments: true,
                votes: true,
                createdBy: { select: { id: true, email: true, name: true } },
            },
            orderBy: { createdAt: 'desc' },
        });

        const grouped: Record<string, any[]> = {};
        for (const idea of ideas) {
            const key = idea.status ?? 'GENERATION';
            if (!grouped[key]) grouped[key] = [];
            grouped[key].push({
                id: idea.id,
                title: idea.title,
                description: idea.description,
                votes: idea.votes?.length ?? 0,
                comments: idea.comments?.length ?? 0,
                createdBy: idea.createdBy,
                createdAt: idea.createdAt,
            });
        }

        return grouped;
    }

    async updateStatus(id: string, dto: UpdateIdeaStatusDto, companyId: string) {
        const res = await this.prisma.idea.updateMany({
            where: { id, companyId },
            data: { status: dto.status },
        });
        if (res.count === 0) throw new BadRequestException('Idea não encontrada ou acesso negado');
        return { updated: res.count };
    }

    async comment(ideaId: string, userId: string, content: string, companyId: string) {
        const idea = await this.prisma.idea.findUnique({ where: { id: ideaId } });

        if (!idea || idea.companyId !== companyId) {
            throw new BadRequestException('Ideia não encontrada ou acesso negado');
        }

        return this.prisma.comment.create({
            data: {
                ideaId,
                userId,
                content,
            },
            include: {
                user: {
                    select: {
                        name: true,
                    },
                },
            },
        });
    }


    async vote(ideaId: string, userId: string, companyId: string) {
        const idea = await this.prisma.idea.findUnique({ where: { id: ideaId } });
        if (!idea || idea.companyId !== companyId) throw new BadRequestException('Idea não encontrada ou acesso negado');

        try {
            return this.prisma.vote.create({ data: { ideaId, userId } });
        } catch (e: any) {
            // Prisma duplicate unique constraint code is P2002
            if (e.code === 'P2002') throw new ConflictException('Usuário já votou nessa ideia');
            throw e;
        }
    }


    async update(id: string, dto: UpdateIdeaDto, companyId: string) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });

        if (!idea || idea.companyId !== companyId) {
            throw new BadRequestException('Ideia inválida ou não pertence à sua empresa');
        }

        return this.prisma.idea.update({
            where: { id },
            data: {
                ...(dto.title && { title: dto.title }),
                ...(dto.description && { description: dto.description }),
                // ...(dto.challengeId && { challengeId: dto.challengeId }), para não precisar validar o challenge novamente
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

    async delete(id: string, companyId: string) {
        const idea = await this.prisma.idea.findUnique({ where: { id } });

        if (!idea || idea.companyId !== companyId) {
            throw new BadRequestException('Ideia inválida ou não pertence à sua empresa');
        }

        await this.prisma.vote.deleteMany({
            where: { ideaId: id },
        });

        await this.prisma.comment.deleteMany({
            where: { ideaId: id },
        });

        return this.prisma.idea.delete({
            where: { id },
        });
    }
}
