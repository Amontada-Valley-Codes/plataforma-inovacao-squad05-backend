import { Controller, Post, Body, Get, Param, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Companies')
@ApiBearerAuth()
@Controller('companies')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class CompaniesController {
    constructor(private companiesService: CompaniesService) { }

    @Post()
    @Roles('HUB_ADMIN')
    @ApiOperation({ summary: 'Cadastrar nova empresa (somente HUB_ADMIN)' })
    async create(@Body() dto: CreateCompanyDto) {
        return this.companiesService.create(dto);
    }

    @Get()
    @Roles('HUB_ADMIN', 'MANAGER')
    @ApiOperation({ summary: 'Listar empresas (HUB_ADMIN vê todas, Gestor só a própria)' })
    async findAll(@Req() req) {
        if (req.user.role === 'HUB_ADMIN') return this.companiesService.findAll();
        return this.companiesService.findOne(req.user.companyId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar empresa por ID (restrito)' })
    async findOne(@Param('id') id: string, @Req() req) {
        if (req.user.role !== 'HUB_ADMIN' && req.user.companyId !== id) {
            throw new ForbiddenException('Você não tem acesso a essa empresa');
        }
        return this.companiesService.findOne(id);
    }
}
