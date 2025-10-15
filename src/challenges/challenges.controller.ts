import { Controller, Post, Get, Param, Body, UseGuards, Request, Put, Delete } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';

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
