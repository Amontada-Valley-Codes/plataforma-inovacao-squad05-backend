import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    async getCompanyDashboard(companyId: string) {
        const ideasCount = await this.prisma.idea.count({
            where: { companyId },
        });

        const startupsConnected = await this.prisma.match.count({
            where: {
                challenge: { companyId },
            },
        });

        const pocsCount = await this.prisma.pOC.count({
            where: { companyId, status: 'COMPLETED' }, // apenas POCs concluídas
        });

        const ideasByStage = await this.prisma.idea.groupBy({
            by: ['status'],
            where: { companyId },
            _count: { status: true },
        });

        const funil = ideasByStage.map(stage => ({
            status: stage.status,
            total: stage._count.status,
        }));

        return {
            totalIdeas: ideasCount,
            totalStartupsConnected: startupsConnected,
            totalPocs: pocsCount,
            funil,
        };
    }
}
