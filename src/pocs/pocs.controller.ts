import { Controller, Get, Post, Patch, Param, Body, Req, UseGuards, Delete } from '@nestjs/common';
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
    @ApiOperation({ summary: 'Criar uma nova POC',
        description: 'Cria uma nova POC vinculada à empresa do usuário autenticado.'
     })
    async create(@Body() dto: CreatePOCDto, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.create(dto, companyId);
    }

    @Get('company')
    @ApiOperation({ summary: 'Listar todos os POCs da empresa do usuário logado',
        description: 'Retorna todos os POCs vinculados à empresa do usuário autenticado.'
     })
    async listByCompany(@Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.listByCompany(companyId);
    }

    @Get('challenge/:challengeId')
    @ApiOperation({ summary: 'Listar POCs de um desafio da empresa do usuário',
        description: 'Retorna todos os POCs vinculados a um desafio específico da empresa do usuário autenticado.'
     })
    async listByChallenge(@Param('challengeId') challengeId: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.listByChallenge(challengeId, companyId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Detalhes de uma POC da empresa do usuário',
        description: 'Retorna os detalhes de uma POC específica vinculada à empresa do usuário autenticado.'
     })
    async getById(@Param('id') id: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.getById(id, companyId);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar uma POC da empresa do usuário',
        description: 'Atualiza os dados de uma POC específica vinculada à empresa do usuário autenticado.'
     })
    async update(@Param('id') id: string, @Body() dto: UpdatePOCDto, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.update(id, dto, companyId);
    }

@Delete(':id')
    @ApiOperation({ summary: 'Excluir uma POC da empresa do usuário',
        description: 'Remove uma POC específica vinculada à empresa do usuário autenticado.'
     })
    async delete(@Param('id') id: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.delete(id, companyId);
    }

}
