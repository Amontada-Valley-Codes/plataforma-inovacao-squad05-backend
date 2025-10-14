import { Controller, Post, Param, Get, UseGuards } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiParam, ApiResponse, ApiBearerAuth } from '@nestjs/swagger'
import { MatchesService } from './matchs.service'
import { AuthGuard } from '@nestjs/passport'

@ApiTags('Matches')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('matches')
export class MatchesController {
    constructor(private readonly matchesService: MatchesService) { }

    @Post(':challengeId/:startupId')
    @ApiOperation({ summary: 'Criar conexão (match) entre desafio e startup' })
    @ApiParam({ name: 'challengeId', description: 'ID do desafio' })
    @ApiParam({ name: 'startupId', description: 'ID da startup' })
    async connect(@Param('challengeId') challengeId: string, @Param('startupId') startupId: string) {
        return this.matchesService.create(challengeId, startupId)
    }

    @Get('challenge/:id')
    @ApiOperation({ summary: 'Listar STARTUPS conectadas a um DESAFIO' })
    @ApiParam({ name: 'id', description: 'ID do desafio' })
    async listByChallenge(@Param('id') id: string) {
        return this.matchesService.listByChallenge(id)
    }

    @Get('startup/:id')
    @ApiOperation({ summary: 'Listar DESAFIOS conectados a uma STARTUP' })
    @ApiParam({ name: 'id', description: 'ID da startup' })
    async listByStartup(@Param('id') id: string) {
        return this.matchesService.listByStartup(id)
    }

    @Get('suggest/:challengeId')
    @ApiOperation({ summary: 'Sugere startups para um desafio específico (baseados na area, segmento e tecnologia)' })
    @ApiParam({
        name: 'challengeId',
        description: 'ID do desafio para o qual sugerir startups',
        type: String,
    })
    async getSuggestedStartups(@Param('challengeId') challengeId: string) {
        return this.matchesService.suggestStartups(challengeId);
    }
}
