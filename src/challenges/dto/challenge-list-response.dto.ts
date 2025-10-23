import { ApiProperty } from '@nestjs/swagger';

export class ChallengeListResponseDto {
    @ApiProperty({ example: 'clh8f3k0f0000abcd1234' })
    id: string;

    @ApiProperty({ example: 'Desafio de Inovação 1' })
    title: string;

    @ApiProperty({ example: 'Descrição resumida do desafio' })
    description: string;

    @ApiProperty({ example: 'Melhorar eficiência logística' })
    objectives: string;

    @ApiProperty({ example: 'Tecnologia' })
    area: string;

    @ApiProperty({ example: 'OPEN' })
    status: string;

    @ApiProperty({ example: '2025-11-30T23:59:59.000Z' })
    endDate: Date;

    @ApiProperty({ example: true })
    isPublic: boolean;

    @ApiProperty({ example: { name: 'João Silva' } })
    createdBy: { name: string };
}
