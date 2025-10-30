import { Controller, Get, Query, Param, UseGuards, Req } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiQuery, ApiParam, ApiBearerAuth } from '@nestjs/swagger'
import { StartupsService } from './startups.service'
import { AuthGuard } from '@nestjs/passport'

@ApiTags('Startups')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('startups')
export class StartupsController {
    constructor(private readonly startupsService: StartupsService) { }

    @Get('pagineted')
    @ApiOperation({ summary: 'Listar startups paginados' })
    @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
    @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
    async findPaginated(@Query('page') page = 1, @Query('limit') limit = 10) {
        const parsePage = Math.max(1, Number(page))
        const parseLimit = Math.min(50, Math.max(1, Number(limit)))
        return this.startupsService.findPaginated(parsePage, parseLimit)
    }

    @Get('all')
    @ApiOperation({ summary: 'Listar todas as startups (não paginado)' })
    async find() {
        return this.startupsService.findAll()
    }

    @Get('allfilters')
    @ApiOperation({ summary: 'Listar startups com filtros opcionais' })
    @ApiQuery({ name: 'segment', required: false, description: 'Segmento de atuação' })
    @ApiQuery({ name: 'technology', required: false, description: 'Tecnologia utilizada' })
    @ApiQuery({ name: 'problem', required: false, description: 'Problema que resolve' })
    async list(
        @Query('segment') segment?: string,
        @Query('technology') technology?: string,
        @Query('problem') problem?: string,
    ) {
        return this.startupsService.findAllSpecific({ segment, technology, problem })
    }

    @Get(':id')
    @ApiOperation({ summary: 'Detalhar uma startup específica' })
    @ApiParam({ name: 'id', description: 'ID da startup' })
    async detail(@Param('id') id: string) {
        return this.startupsService.findOne(id)
    }

    @Get('me/pocs')
    @ApiOperation({ summary: 'Listar POCs da startup logada' })
    async myPocs(@Req() req: any) {
        const startupId = req.user.id
        const pocs = await this.startupsService.findMyPocs(startupId)
        return { total: pocs.length, data: pocs }
    }
}
