import { Controller, Post, Get, Param, Body, UseGuards, Request, Put, Delete, Query, Req, BadRequestException } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { Challenge } from '@prisma/client';

@ApiTags('challenges')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('challenges')
export class ChallengesController {
    constructor(private readonly challengesService: ChallengesService) { }

    @Post()
    @ApiOperation({ summary: 'Criar desafio (pertence à empresa do usuário autenticado)' })
    async create(@Body() dto: CreateChallengeDto, @Request() req) {
        const userId = req.user.id || req.user.sub;
        const companyId = req.user.companyId;

        return this.challengesService.create(dto, companyId, userId);
    }

    @ApiOperation({ summary: 'Listar desafios públicos' })
    @Get('publics')
    async getChallengesIsPublic(): Promise<Challenge[]> {
        return this.challengesService.getChallengesIsPublic();
    }

    @Get('last')
    @ApiOperation({ summary: 'Retorna o último desafio criado da empresa do usuário logado' })
    @ApiBearerAuth()
    async getLastChallenge(@Req() req) {
        const companyId = req.user.companyId; // pega a empresa do JWT
        return this.challengesService.getLastChallenge(companyId);
    }

    @Get('next')
    @ApiOperation({
        summary: 'Retorna o próximo desafio da empresa do usuário logado, sequencialmente',
        description: 'Se não passar lastId, retorna o último desafio criado. Caso passe lastId, retorna o próximo desafio mais antigo em relação a esse.',
    })
    @ApiQuery({
        name: 'lastId',
        required: false,
        description: 'ID do último desafio retornado para paginação sequencial',
        example: 'clh8f3k0f0000abcd1234',
    })
    @ApiResponse({
        status: 200,
        description: 'Desafio encontrado com todas as informações',
        schema: {
            example: {
                id: 'clh8f3k0f0000abcd1234',
                title: 'Desafio de Inovação 1',
                description: 'Descrição completa do desafio',
                objectives: 'Objetivos do desafio',
                area: 'Saúde',
                benefits: 'Benefícios esperados',
                status: 'OPEN',
                startDate: '2025-10-01T00:00:00.000Z',
                endDate: '2025-10-31T23:59:59.000Z',
                isPublic: true,
                createdAt: '2025-10-01T10:00:00.000Z',
                updatedAt: '2025-10-01T10:00:00.000Z',
                createdBy: {
                    id: 'user123',
                    name: 'João Silva'
                },
                ideas: [
                    {
                        id: 'idea123',
                        title: 'Ideia 1',
                        status: 'GENERATION',
                        createdAt: '2025-10-01T11:00:00.000Z'
                    },
                    {
                        id: 'idea124',
                        title: 'Ideia 2',
                        status: 'IDEATION',
                        createdAt: '2025-10-02T09:00:00.000Z'
                    }
                ]
            }
        }
    })
    @ApiBearerAuth()
    async getNextChallenge(@Req() req, @Query('lastId') lastId?: string) {
        const companyId = req.user.companyId;
        return this.challengesService.getNextChallenge(companyId, lastId);
    }

    @Get()
    @ApiOperation({ summary: 'Listar desafios da empresa do usuário' })
    async findAll(@Request() req) {
        return this.challengesService.findAll(req.user.companyId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Detalhes do desafio (inclui resumo das ideias)' })
    async findOne(@Param('id') id: string, @Request() req) {
        return this.challengesService.findOne(id, req.user.companyId);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Atualizar desafio (mesma empresa)' })
    async update(@Param('id') id: string, @Body() dto: UpdateChallengeDto, @Request() req) {
        return this.challengesService.update(id, dto, req.user.companyId);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remover desafio' })
    async remove(@Param('id') id: string, @Request() req) {
        return this.challengesService.remove(id, req.user.companyId);
    }

    @Get(':id/suggestions')
    @ApiOperation({ summary: 'Sugerir startups aderentes a um desafio' })
    @ApiParam({ name: 'id', description: 'ID do desafio' })
    async suggestions(@Param('id') id: string) {
        return this.challengesService.getSuggestedStartups(id)
    }


}