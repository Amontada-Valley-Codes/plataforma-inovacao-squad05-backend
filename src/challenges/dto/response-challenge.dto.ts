import { ApiProperty } from '@nestjs/swagger';

export class ChallengeResponseDto {
    @ApiProperty({ example: 'clh8f3k0f0000abcd1234' })
    id: string;

    @ApiProperty({ example: 'Desafio de Inovação Sustentável' })
    title: string;

    @ApiProperty({ example: 'Explorar soluções para logística reversa.' })
    description: string;

    @ApiProperty({ example: 'Reduzir impacto ambiental no transporte de insumos.' })
    objectives: string;

    @ApiProperty({ example: 'Sustentabilidade' })
    area: string;

    @ApiProperty({ example: 'Parceria e visibilidade no setor.' })
    benefits: string;

    @ApiProperty({ example: 'OPEN' })
    status: string;

    @ApiProperty({ example: '2025-10-01T00:00:00.000Z' })
    startDate: Date;

    @ApiProperty({ example: '2025-10-31T23:59:59.000Z' })
    endDate: Date;

    @ApiProperty({ example: true })
    isPublic: boolean;

    @ApiProperty({ example: '2025-10-01T10:00:00.000Z' })
    createdAt: Date;


    @ApiProperty({
        example: [
            { id: 'idea1', title: 'Ideia Sustentável', status: 'IDEATION' },
            { id: 'idea2', title: 'App Verde', status: 'VALIDATION' },
        ],
    })
    ideas?: { id: string; title: string; status: string; createdAt: Date }[];

    @ApiProperty({
        example: { name: 'João Silva' },
        description: 'Usuário que criou o desafio',
    })
    createdBy: { name: string };
}
