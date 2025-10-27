import {
    Controller,
    Post,
    Get,
    Param,
    Body,
    UseGuards,
    Request,
    Put,
    Delete,
    Query,
    Req,
    BadRequestException,
} from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { AuthGuard } from '@nestjs/passport';
import {
    ApiTags,
    ApiBearerAuth,
    ApiOperation,
    ApiParam,
    ApiResponse,
    ApiQuery,
} from '@nestjs/swagger';
import { ChallengeResponseDto } from './dto/response-challenge.dto';
import { ChallengeListResponseDto } from './dto/challenge-list-response.dto';

@ApiTags('Challenges')
@Controller('challenges')
export class ChallengesController {
    constructor(private readonly challengesService: ChallengesService) { }

    // 🧩 Criar um desafio
    @Post()
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Criar desafio (pertence à empresa do usuário autenticado)',
        description:
            'Cria um novo desafio vinculado à empresa do usuário autenticado. O campo companyId é extraído do token JWT.',
    })
    @ApiResponse({
        status: 201,
        description: 'Desafio criado com sucesso.',
        type: ChallengeResponseDto,
    })
    @ApiResponse({
        status: 400,
        description: 'Dados inválidos ou empresa não encontrada.',
    })
    async create(@Body() dto: CreateChallengeDto, @Request() req) {
        const userId = req.user.id || req.user.sub;
        const companyId = req.user.companyId;
        return this.challengesService.create(dto, companyId, userId);
    }

    // 🌍 Desafios públicos
    @Get('publics')
    @ApiOperation({
        summary: 'Listar desafios públicos',
        description: 'Retorna todos os desafios marcados como públicos (isPublic = true).',
    })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios públicos retornada com sucesso.',
        type: [ChallengeListResponseDto],
    })
    async getChallengesIsPublic() {
        return this.challengesService.getChallengesIsPublic();
    }

    // 🕐 Último desafio criado pela empresa
    @Get('last')
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Retorna o último desafio da empresa do usuário logado',
        description:
            'Busca o desafio mais recentemente criado pela empresa vinculada ao usuário autenticado.',
    })
    @ApiResponse({
        status: 200,
        description: 'Último desafio criado pela empresa retornado com sucesso.',
        type: ChallengeResponseDto,
    })
    async getLastChallenge(@Req() req) {
        const companyId = req.user.companyId;
        return this.challengesService.getLastChallenge(companyId);
    }

    // 🔁 Próximo desafio (paginado)
    @Get('next')
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Retorna o próximo desafio da empresa, em ordem decrescente',
        description:
            'Se nenhum parâmetro for passado, retorna o desafio mais recente. Caso `lastId` seja informado, retorna o desafio anterior (mais antigo).',
    })
    @ApiQuery({
        name: 'lastId',
        required: false,
        description: 'ID do último desafio retornado para paginação sequencial',
        example: 'clh8f3k0f0000abcd1234',
    })
    @ApiResponse({
        status: 200,
        description: 'Desafio retornado com sucesso.',
        type: ChallengeResponseDto,
    })
    async getNextChallenge(@Req() req, @Query('lastId') lastId?: string) {
        const companyId = req.user.companyId;
        return this.challengesService.getNextChallenge(companyId, lastId);
    }

    // 📋 Listar todos os desafios da empresa
    @Get()
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Listar desafios da empresa do usuário autenticado',
        description:
            'Retorna todos os desafios cadastrados que pertencem à mesma empresa do usuário logado.',
    })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios retornada com sucesso.',
        type: [ChallengeListResponseDto],
    })
    async findAll(@Request() req) {
        return this.challengesService.findAll(req.user.companyId);
    }

    // 🔍 Buscar um desafio específico
    @Get(':id')
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Detalhar um desafio',
        description:
            'Retorna as informações completas de um desafio (inclui criador, ideias e status).',
    })
    @ApiParam({ name: 'id', description: 'ID do desafio a ser buscado' })
    @ApiResponse({
        status: 200,
        description: 'Detalhes do desafio retornados com sucesso.',
        type: ChallengeResponseDto,
    })
    async findOne(@Param('id') id: string, @Request() req) {
        return this.challengesService.findOne(id, req.user.companyId);
    }

    // ✏️ Atualizar desafio
    @Put(':id')
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Atualizar desafio da empresa',
        description:
            'Atualiza os dados de um desafio pertencente à empresa do usuário autenticado.',
    })
    @ApiParam({ name: 'id', description: 'ID do desafio a ser atualizado' })
    @ApiResponse({
        status: 200,
        description: 'Desafio atualizado com sucesso.',
    })
    async update(
        @Param('id') id: string,
        @Body() dto: UpdateChallengeDto,
        @Request() req,
    ) {
        return this.challengesService.update(id, dto, req.user.companyId);
    }

    // 🗑️ Remover desafio
    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Remover desafio da empresa',
        description:
            'Remove um desafio da base de dados, garantindo que pertença à mesma empresa do usuário logado.',
    })
    @ApiParam({ name: 'id', description: 'ID do desafio a ser removido' })
    @ApiResponse({
        status: 200,
        description: 'Desafio removido com sucesso.',
    })
    async remove(@Param('id') id: string, @Request() req) {
        return this.challengesService.remove(id, req.user.companyId);
    }

    // 💡 Sugerir startups aderentes a um desafio
    @Get(':id/suggestions')
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({
        summary: 'Sugerir startups aderentes a um desafio',
        description:
            'Retorna startups sugeridas de acordo com a área, objetivos ou setor do desafio informado.',
    })
    @ApiParam({ name: 'id', description: 'ID do desafio para gerar sugestões' })
    @ApiResponse({
        status: 200,
        description: 'Lista de startups sugeridas retornada com sucesso.',
        schema: {
            example: [
                { id: 'startup1', name: 'TechGreen', segment: 'Sustentabilidade' },
                { id: 'startup2', name: 'EcoLog', segment: 'Logística Verde' },
            ],
        },
    })
    async suggestions(@Param('id') id: string) {
        return this.challengesService.getSuggestedStartups(id);
    }
}
