import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchesService {
    constructor(private prisma: PrismaService) { }

    async create(challengeId: string, startupId: string) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id: challengeId },
        });
        if (!challenge) throw new BadRequestException('Desafio não encontrado');

        const startup = await this.prisma.startup.findUnique({
            where: { id: startupId },
        });
        if (!startup) throw new BadRequestException('Startup não encontrada');

        return this.prisma.match.create({
            data: {
                challenge: { connect: { id: challengeId } },
                startup: { connect: { id: startupId } },
            },
        });
    }

    async listByChallenge(challengeId: string) {
        return this.prisma.match.findMany({
            where: { challengeId },
            include: { startup: true },
        });
    }

    async listByStartup(startupId: string) {
        return this.prisma.match.findMany({
            where: { startupId },
            include: { challenge: true },
        });
    }

    async suggestStartups(challengeId: string) {
        const challenge = await this.prisma.challenge.findUnique({
            where: { id: challengeId },
        });
        if (!challenge) throw new Error('Desafio não encontrado');

        const startups = await this.prisma.startup.findMany({
            where: {
                OR: [
                    { segment: { contains: challenge.area, mode: 'insensitive' } },
                    { technologies: { hasSome: challenge.area.split(' ') } },
                ],
            },
            take: 5,
        });

        return startups;
    }
}
