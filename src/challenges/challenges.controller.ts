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
import { Challenge } from '@prisma/client';
import { ChallengeResponseDto } from './dto/response-challenge.dto';

@ApiTags('Challenges')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('challenges')
export class ChallengesController {
    constructor(private readonly challengesService: ChallengesService) { }

    // 🧩 Criar um desafio
    @Post()
    @ApiOperation({
        summary: 'Criar desafio (pertence à empresa do usuário autenticado)',
        description:
            'Cria um novo desafio vinculado à empresa do usuário autenticado. O campo companyId é extraído do token JWT.',
    })
    @ApiResponse({
        status: 201,
        description: 'Desafio criado com sucesso.',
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
        schema: { example: {} }
    })
    async getChallengesIsPublic(): Promise<Challenge[]> {
        return this.challengesService.getChallengesIsPublic();
    }

    // 🕐 Último desafio criado pela empresa
    @Get('last')
    @ApiOperation({ summary: 'Retorna o último desafio da empresa do usuário logado' })
    @ApiResponse({ status: 200, type: ChallengeResponseDto })
    async getLastChallenge(@Req() req) {
        const companyId = req.user.companyId;
        return this.challengesService.getLastChallenge(companyId);
    }

    // 🔁 Próximo desafio
    @Get('next')
    @ApiOperation({
        summary: 'Retorna o próximo desafio da empresa do usuário logado, em ordem decrescente',
        description:
            'Se nenhum parâmetro for passado, retorna o desafio mais recente. Caso o parâmetro `lastId` seja informado, retorna o desafio anterior na sequência (mais antigo).',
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
                createdBy: { name: 'João Silva' },
                ideas: [
                    { id: 'idea123', title: 'Ideia 1', status: 'GENERATION' },
                    { id: 'idea124', title: 'Ideia 2', status: 'IDEATION' },
                ],
            },
        },
    })
    async getNextChallenge(@Req() req, @Query('lastId') lastId?: string) {
        const companyId = req.user.companyId;
        return this.challengesService.getNextChallenge(companyId, lastId);
    }

    // 📋 Listar todos os desafios da empresa
    @Get()
    @ApiOperation({
        summary: 'Listar desafios da empresa do usuário autenticado',
        description:
            'Retorna todos os desafios cadastrados que pertencem à mesma empresa do usuário logado.',
    })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios retornada com sucesso.',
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
                isPublic: false,
                createdAt: '2025-10-01T10:00:00.000Z',
                createdBy: { name: 'João Silva' },
            }
        }
    })
    async findAll(@Request() req) {
        return this.challengesService.findAll(req.user.companyId);
    }

    // 🔍 Buscar um desafio específico
    @Get(':id')
    @ApiOperation({
        summary: 'Detalhar um desafio',
        description:
            'Retorna as informações completas de um desafio (inclui criador, ideias e dados de status).',
    })
    @ApiParam({ name: 'id', description: 'ID do desafio a ser buscado' })
    @ApiResponse({
        status: 200,
        description: 'Detalhes do desafio retornados com sucesso.',
    })
    async findOne(@Param('id') id: string, @Request() req) {
        return this.challengesService.findOne(id, req.user.companyId);
    }

    // ✏️ Atualizar desafio
    @Put(':id')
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

    // 💡 Sugerir startups
    @Get(':id/suggestions')
    @ApiOperation({
        summary: 'Sugerir startups aderentes a um desafio',
        description:
            'Retorna startups sugeridas de acordo com a área, objetivos ou setor do desafio informado.',
    })
    @ApiParam({ name: 'id', description: 'ID do desafio para gerar sugestões' })
    @ApiResponse({
        status: 200,
        description: 'Lista de startups sugeridas retornada com sucesso.',
    })
    async suggestions(@Param('id') id: string) {
        return this.challengesService.getSuggestedStartups(id);
    }
}
