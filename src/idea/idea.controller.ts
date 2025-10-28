import { Controller, Post, Get, Body, Request, UseGuards, Param, Patch, Delete, Req, Put } from '@nestjs/common';
import { IdeasService } from './idea.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { UpdateIdeaStatusDto } from './dto/update-idea-status.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { UpdateIdeaDto } from './dto/update-idea.dto';
import { IdeaResponseDto } from './dto/response-idea.dto';
import { CommentReponseDto } from './dto/comment-response.dto';
import { IdeaListResponseDto } from './dto/idea-list-response.do';
import { VoteResponseDto } from './dto/vote-response.dto';
import { KanbanResponseDto } from './dto/kanban-response.dto';
import { UpdateResponseIdeaStatusDto } from './dto/update-response-idea-status.dto';

@ApiTags('ideas')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('ideas')
export class IdeasController {
    constructor(private readonly ideasService: IdeasService) { }

    @Post()
    @ApiOperation({ summary: 'Submeter ideia a um desafio (entra em status de GENERATION)', description: 'Associa uma idea a um desafio existente' })
    @ApiResponse({ status: 201, description: 'Ideia submetida', type: IdeaResponseDto })
    async create(@Body() dto: CreateIdeaDto, @Request() req) {
        return this.ideasService.create(dto, req.user.id || req.user.sub, req.user.companyId);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todas ideias da empresa', description: 'Lista todas as ideias da empresa do usuário logado' })
    @ApiResponse({ status: 200, description: 'Ideias da empresa listadas', type: IdeaListResponseDto })
    async findAll(@Request() req) {
        return this.ideasService.findAllByCompany(req.user.companyId);
    }

    @Get('challenge/:challengeId')
    @ApiResponse({ status: 200, description: 'Listagem de ideias do desafio feita', type: IdeaListResponseDto })
    @ApiOperation({ summary: 'Listar ideias de um desafio específico' })
    async findByChallenge(@Param('challengeId') challengeId: string, @Request() req) {
        return this.ideasService.findByChallenge(challengeId, req.user.companyId);
    }

    @Get('kanban')
    @ApiOperation({ summary: 'Kanban: agrupar ideias por status (toda a empresa)' })
    @ApiResponse({ status: 200, description: 'Ideias agrupadas por status', type: KanbanResponseDto })
    async kanban(@Request() req) {
        return this.ideasService.kanban(req.user.companyId);
    }

    @Get('kanban/:challengeId')
    @ApiOperation({ summary: 'Kanban: agrupar ideias por status (um desafio)' })
    @ApiResponse({ status: 200, description: 'Ideias agrupadas por status', type: KanbanResponseDto })
    async kanbanByChallenge(@Param('challengeId') challengeId: string, @Request() req) {
        return this.ideasService.kanban(req.user.companyId, challengeId);
    }

    @Patch(':id/status')
    @UseGuards(RolesGuard)
    @Roles('EVALUATOR', 'MANAGER', 'HUB_ADMIN')
    @ApiOperation({ summary: 'Atualizar status da ideia (avaliadores/gestores)' })
    @ApiResponse({ status: 200, description: 'Status atualizado', type: UpdateResponseIdeaStatusDto })
    async updateStatus(@Param('id') id: string, @Body() dto: UpdateIdeaStatusDto, @Request() req) {
        return this.ideasService.updateStatus(id, dto, req.user.companyId);
    }

    @ApiOperation({ summary: 'Atualizar uma ideia (parcialmente)' })
    @ApiResponse({ status: 200, type: IdeaResponseDto })
    @Put(':id')
    async updateIdea(
        @Param('id') id: string,
        @Body() dto: UpdateIdeaDto,
        @Req() req: any
    ) {
        const companyId = req.user.companyId;
        return this.ideasService.update(id, dto, companyId);
    }

    @Post(':id/comment')
    @ApiOperation({ summary: 'Comentar em uma ideia' })
    @ApiResponse({ status: 201, type: CommentReponseDto })
    async comment(@Param('id') id: string, @Body() dto: CreateCommentDto, @Request() req) {
        return this.ideasService.comment(id, req.user.id || req.user.sub, dto.content, req.user.companyId);
    }

    @Post(':id/vote')
    @ApiOperation({ summary: 'Votar em uma ideia' })
    @ApiResponse({ status: 201, description: 'Sucesso', type: VoteResponseDto })
    async vote(@Param('id') id: string, @Request() req) {
        return this.ideasService.vote(id, req.user.id || req.user.sub, req.user.companyId);
    }

    @ApiOperation({ summary: 'Deletar uma ideia' })
    @ApiResponse({ status: 200, description: 'Ideia deletada com sucesso', type: IdeaResponseDto })
    @Delete(':id')
    async deleteIdea(
        @Param('id') id: string,
        @Req() req: any
    ) {
        const userId = req.user.id;
        const companyId = req.user.companyId;

        return this.ideasService.delete(id, companyId);
    }
}
