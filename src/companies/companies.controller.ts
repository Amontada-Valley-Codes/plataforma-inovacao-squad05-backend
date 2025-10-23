import { Controller, Post, Body, Get, Param, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CompanyResponseDto } from './dto/response-company.dto';

@ApiTags('Companies')
@ApiBearerAuth()
@Controller('companies')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class CompaniesController {
    constructor(private companiesService: CompaniesService) { }

    @Post()
    @Roles('HUB_ADMIN')
    @ApiOperation({ summary: 'Cadastrar nova empresa (somente HUB_ADMIN)', description: 'Cria uma nova empresa vinda do Hub_admin.' })
    @ApiResponse({ status: 200, description: 'Empresa criada com sucesso', type: CompanyResponseDto })
    async create(@Body() dto: CreateCompanyDto) {
        return this.companiesService.create(dto);
    }

    @Get()
    @Roles('HUB_ADMIN', 'MANAGER')
    @ApiOperation({ summary: 'Listar empresas (HUB_ADMIN vê todas, Gestor só a própria)', description: 'Lista empresa que o usário está.' })
    @ApiParam({ name: 'id', description: 'ID da empresa a ser buscada' })
    @ApiResponse({ status: 200, description: 'Empresas do usuario logado listadas com sucesso', type: CompanyResponseDto })
    async findAll(@Req() req) {
        if (req.user.role === 'HUB_ADMIN') return this.companiesService.findAll();
        return this.companiesService.findOne(req.user.companyId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar empresa por ID (restrito)', description: 'Busca empresas que o usuário esta associado pelo ID.' })
    @ApiParam({ name: 'id', description: 'ID da empresa a ser buscada' })
    @ApiResponse({ status: 200, description: 'Empresas do usuario logado listadas com sucesso', type: CompanyResponseDto })
    async findOne(@Param('id') id: string, @Req() req) {
        if (req.user.role !== 'HUB_ADMIN' && req.user.companyId !== id) {
            throw new ForbiddenException('Você não tem acesso a essa empresa');
        }
        return this.companiesService.findOne(id);
    }
}
