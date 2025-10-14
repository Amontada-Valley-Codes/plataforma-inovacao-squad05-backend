import { Controller, Get, Post, Patch, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { POCsService } from './pocs.service';
import { CreatePOCDto } from './dto/create-poc.dto';
import { UpdatePOCDto } from './dto/update-poc.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('POCs')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('pocs')
export class POCsController {
    constructor(private pocsService: POCsService) { }

    @Post()
    @ApiOperation({ summary: 'Criar uma nova POC' })
    async create(@Body() dto: CreatePOCDto, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.create(dto, companyId);
    }

    @Get('company')
    @ApiOperation({ summary: 'Listar todos os POCs da empresa do usuário logado' })
    async listByCompany(@Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.listByCompany(companyId);
    }

    @Get('challenge/:challengeId')
    @ApiOperation({ summary: 'Listar POCs de um desafio da empresa do usuário' })
    async listByChallenge(@Param('challengeId') challengeId: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.listByChallenge(challengeId, companyId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Detalhes de uma POC da empresa do usuário' })
    async getById(@Param('id') id: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.getById(id, companyId);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar uma POC da empresa do usuário' })
    async update(@Param('id') id: string, @Body() dto: UpdatePOCDto, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.update(id, dto, companyId);
    }
}
