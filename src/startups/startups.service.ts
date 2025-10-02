import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class StartupsService {
    constructor(private prisma: PrismaService) { }

    async findAll(filters: { segment?: string; technology?: string; problem?: string }) {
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
}