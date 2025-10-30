import { Controller, Get, Post, Patch, Param, Body, Req, UseGuards, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { POCsService } from './pocs.service';
import { CreatePOCDto } from './dto/create-poc.dto';
import { UpdatePOCDto } from './dto/update-poc.dto';
import { AuthGuard } from '@nestjs/passport';
import { POCResponseDto } from './dto/response-poc.dto';
import { POCListResponseDto } from './dto/response-list-poc.dto';
import { POCChallengeResponseDto } from './dto/poc-challenge-response.dto';
import { POCResponseByIdDto } from './dto/POC-Response-By-Id.dto';
import { POCPatchResponseDto } from './dto/patch-response.dto';
import { POCDeleteResponseDto } from './dto/delete-response.dto';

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
     @ApiResponse({
             status: 201,
             description: 'POC criada com sucesso.',
             type: POCResponseDto ,
         })
         @ApiResponse({
             status: 400,
             description: 'POC inválida ou empresa não encontrada.',
         })
    async create(@Body() dto: CreatePOCDto, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.create(dto, companyId);
    }

    @Get('company')
    @ApiOperation({ summary: 'Listar todos os POCs da empresa do usuário logado',
        description: 'Retorna todos os POCs vinculados à empresa do usuário autenticado.'
     })
     @ApiResponse({
             status: 201,
             description: 'POCs listadas com sucesso.',
             type: POCListResponseDto ,
             isArray: true,
         })
         @ApiResponse({
             status: 400,
             description: 'POCs inválidos ou empresa não encontrada.',
         })
    async listByCompany(@Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.listByCompany(companyId);
    }
    
    @Get('challenge/:challengeId')
    @ApiOperation({ summary: 'encontrar POCs de um desafio da empresa do usuário',
        description: 'Retorna todos os POCs vinculados a um desafio específico da empresa do usuário autenticado.'
     })
    @ApiResponse({
             status: 201,
             description: 'encontrar POCs de desafio com sucesso.',
             type: POCChallengeResponseDto ,
             isArray: true,
         })
         @ApiResponse({
             status: 400,
             description: 'POCs inválidos ou empresa não encontrada.',
         })
    async listByChallenge(@Param('challengeId') challengeId: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.listByChallenge(challengeId, companyId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Detalhes de uma POC da empresa do usuário',
        description: 'Retorna os detalhes de uma POC específica vinculada à empresa do usuário autenticado.'
     })
     @ApiResponse({
             status: 201,
             description: 'encontrar POCs de desafio com sucesso.',
             type: POCResponseByIdDto,
         })
         @ApiResponse({
             status: 400,
             description: 'POCs inválidos ou empresa não encontrada.',
         })
    async getById(@Param('id') id: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.getById(id, companyId);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar uma POC da empresa do usuário',
        description: 'Atualiza os dados de uma POC específica vinculada à empresa do usuário autenticado.'
     })
      @ApiResponse({
             status: 201,
             description: 'POC atualizada com sucesso.',
             type: POCPatchResponseDto,
         })
         @ApiResponse({
             status: 400,
             description: 'POC inválida ou empresa não encontrada.',
         })
    async update(@Param('id') id: string, @Body() dto: UpdatePOCDto, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.update(id, dto, companyId);
    }

@Delete(':id')
    @ApiOperation({ summary: 'Excluir uma POC da empresa do usuário',
        description: 'Remove uma POC específica vinculada à empresa do usuário autenticado.'
     })
      @ApiResponse({
             status: 201,
             description: 'POC excluída com sucesso.',
             type: POCDeleteResponseDto,
         })
         @ApiResponse({
             status: 400,
             description: 'POC inválida ou empresa não encontrada.',
         })
    async delete(@Param('id') id: string, @Req() req) {
        const companyId = req.user.companyId;
        return this.pocsService.delete(id, companyId);
    }

}
