import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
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

    @Get()
    @Roles('HUB_ADMIN', 'MANAGER', 'EVALUATOR')
    @ApiOperation({
        summary: 'Retorna o dashboard do gestor logado',
        description: 'Exibe as principais métricas e o funil de ideias da empresa do gestor logado.',
    })
    async getDashboard(@Req() req) {
        const companyId = req.user.companyId;
        return this.dashboardService.getCompanyDashboard(companyId);
    }

}
