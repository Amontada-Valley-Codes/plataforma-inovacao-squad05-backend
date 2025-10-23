import { ApiProperty } from '@nestjs/swagger';

class FunnelStageDto {
    @ApiProperty({ example: 'GENERATION', description: 'Etapa do funil de ideias' })
    status: string;

    @ApiProperty({ example: 10, description: 'Quantidade de ideias nesta etapa' })
    total: number;
}

export class DashboardResponseDto {
    @ApiProperty({
        example: 42,
        description: 'Número total de ideias registradas pela empresa'
    })
    totalIdeas: number;

    @ApiProperty({
        example: 8,
        description: 'Quantidade total de startups conectadas'
    })
    totalStartupsConnected: number;

    @ApiProperty({
        example: 3,
        description: 'Número de POCs concluídas'
    })
    totalPocs: number;

    @ApiProperty({
        type: [FunnelStageDto],
        description: 'Distribuição das ideias por estágio no funil de inovação'
    })
    funil: FunnelStageDto[];
}
