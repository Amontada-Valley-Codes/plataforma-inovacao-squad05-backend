import { Controller, Post, Body, Get, Param, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('companies')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class CompaniesController {
    constructor(private companiesService: CompaniesService) { }

    // Somente HUB_ADMIN pode criar novas empresas (admin do hub)
    @Post()
    @Roles('HUB_ADMIN')
    async create(@Body() dto: CreateCompanyDto) {
        return this.companiesService.create(dto);
    }

    // HUB_ADMIN vê todas; outros só se for a própria empresa (ou negar)
    @Get()
    @Roles('HUB_ADMIN', 'MANAGER')
    async findAll(@Req() req) {
        // Managers geralmente só precisam da sua própria empresa, mas deixei lista apenas para HUB_ADMIN e MANAGER
        if (req.user.role === 'HUB_ADMIN') return this.companiesService.findAll();
        // Se for MANAGER, devolve apenas a empresa dele
        return this.companiesService.findOne(req.user.companyId);
    }

    // GET /companies/:id  -> HUB_ADMIN pode ver qualquer; outros só se id === companyId
    @Get(':id')
    async findOne(@Param('id') id: string, @Req() req) {
        if (req.user.role !== 'HUB_ADMIN' && req.user.companyId !== id) {
            throw new ForbiddenException('Você não tem acesso a essa empresa');
        }
        return this.companiesService.findOne(id);
    }
}
