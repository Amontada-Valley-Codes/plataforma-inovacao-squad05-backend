import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class StartupsService {
    constructor(private prisma: PrismaService) { }

    async findAllSpecific(filters: { segment?: string; technology?: string; problem?: string }) {
        return this.prisma.startup.findMany({
            where: {
                segment: filters.segment,
                problems: filters.problem ? { contains: filters.problem, mode: 'insensitive' } : undefined,
                technologies: filters.technology ? { has: filters.technology } : undefined,
            }
        })
    }

    async findOne(id: string) {
        return this.prisma.startup.findUnique({ where: { id } })
    }

    async findPaginated(page: number, limit: number) {
        const [places, total] = await this.prisma.$transaction([
            this.prisma.startup.findMany({
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.startup.count(),
        ]);
        return {
            data: places,
            meta: { total, page, lastPage: Math.ceil(total / limit) },
        };
    }

    async findAll() {
        return this.prisma.startup.findMany()
    }

    async findMyPocs(startupId: string) {
        return this.prisma.pOC.findMany({
            where: { startupId },
            select: {
                id: true,
                name: true,
                description: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                company: { select: { name: true } }
            },
            orderBy: { createdAt: 'desc' },
        });
    }
}