import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('dashboard')
export class DashboardController {
    constructor(private dashboardService: DashboardService) { }

    @Get(':companyId')
    @Roles('HUB_ADMIN', 'MANAGER')
    @ApiOperation({
        summary: 'Retorna o dashboard do gestor',
        description: 'Exibe as principais métricas e o funil de ideias da empresa do gestor logado.',
    })
    @ApiParam({
        name: 'companyId',
        description: 'ID da empresa do gestor',
        example: 'clh8f3k0f0000abcd1234',
    })
    @ApiResponse({
        status: 200,
        description: 'Resumo de indicadores e dados do funil, incluindo POCs',
        schema: {
            example: {
                totalIdeas: 45,
                totalStartupsConnected: 8,
                totalPocs: 3,
                funil: [
                    { status: 'GENERATION', total: 12 },
                    { status: 'IDEATION', total: 10 },
                    { status: 'TRIAGE', total: 8 },
                    { status: 'IMPLEMENTATION', total: 10 },
                    { status: 'COMPLETED', total: 5 },
                ],
            },
        },
    })
    async getDashboard(@Param('companyId') companyId: string) {
        return this.dashboardService.getCompanyDashboard(companyId);
    }
}
