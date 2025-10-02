import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiQuery, ApiParam, ApiBearerAuth } from '@nestjs/swagger'
import { StartupsService } from './startups.service'
import { AuthGuard } from '@nestjs/passport'

@ApiTags('Startups')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('startups')
export class StartupsController {
    constructor(private readonly startupsService: StartupsService) { }

    @Get()
    @ApiOperation({ summary: 'Listar startups com filtros opcionais' })
    @ApiQuery({ name: 'segment', required: false, description: 'Segmento de atuação' })
    @ApiQuery({ name: 'technology', required: false, description: 'Tecnologia utilizada' })
    @ApiQuery({ name: 'problem', required: false, description: 'Problema que resolve' })
    async list(
        @Query('segment') segment?: string,
        @Query('technology') technology?: string,
        @Query('problem') problem?: string,
    ) {
        return this.startupsService.findAll({ segment, technology, problem })
    }

    @Get(':id')
    @ApiOperation({ summary: 'Detalhar uma startup específica' })
    @ApiParam({ name: 'id', description: 'ID da startup' })
    async detail(@Param('id') id: string) {
        return this.startupsService.findOne(id)
    }
}
