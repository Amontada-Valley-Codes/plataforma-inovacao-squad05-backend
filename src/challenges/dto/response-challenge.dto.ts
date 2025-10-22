import { ApiProperty } from '@nestjs/swagger';

export class IdeaSummaryDto {
    @ApiProperty({ example: 'idea123', description: 'ID da ideia' })
    id: string;

    @ApiProperty({ example: 'Ideia revolucionária', description: 'Título da ideia' })
    title: string;

    @ApiProperty({ example: 'GENERATION', description: 'Status atual da ideia' })
    status: string;

    @ApiProperty({
        example: '2025-10-02T09:00:00.000Z',
        description: 'Data de criação da ideia',
    })
    createdAt: Date;
}

export class CreatedByDto {
    @ApiProperty({ example: 'user123', description: 'ID do usuário criador do desafio' })
    id: string;

    @ApiProperty({ example: 'João Silva', description: 'Nome do usuário criador' })
    name: string;
}

export class ChallengeResponseDto {
    @ApiProperty({ example: 'clh8f3k0f0000abcd1234', description: 'ID do desafio' })
    id: string;

    @ApiProperty({ example: 'Desafio de Inovação', description: 'Título do desafio' })
    title: string;

    @ApiProperty({
        example: 'Resolver gargalos na cadeia logística da empresa',
        description: 'Descrição detalhada do desafio',
    })
    description: string;

    @ApiProperty({
        example: 'Melhorar eficiência em 30%',
        description: 'Objetivos esperados com o desafio',
    })
    objectives: string;

    @ApiProperty({
        example: 'Logística',
        description: 'Área temática do desafio',
    })
    area: string;

    @ApiProperty({
        example: 'Parcerias estratégicas, visibilidade, aprendizado',
        description: 'Benefícios oferecidos às startups participantes',
    })
    benefits: string;

    @ApiProperty({
        example: 'OPEN',
        description: 'Status atual do desafio (ex: DRAFT, OPEN, CLOSED)',
    })
    status: string;

    @ApiProperty({
        example: '2025-10-01T00:00:00.000Z',
        description: 'Data de início do desafio',
    })
    startDate: Date;

    @ApiProperty({
        example: '2025-10-31T23:59:59.000Z',
        description: 'Data de término do desafio',
    })
    endDate: Date;

    @ApiProperty({
        example: true,
        description: 'Indica se o desafio é público',
    })
    isPublic: boolean;

    @ApiProperty({
        example: '2025-10-01T10:00:00.000Z',
        description: 'Data de criação do desafio',
    })
    createdAt: Date;

    @ApiProperty({
        example: '2025-10-01T12:00:00.000Z',
        description: 'Data da última atualização',
    })
    updatedAt: Date;

    @ApiProperty({ type: CreatedByDto })
    createdBy: CreatedByDto;

    @ApiProperty({ type: [IdeaSummaryDto], description: 'Lista de ideias associadas ao desafio' })
    ideas: IdeaSummaryDto[];
}
