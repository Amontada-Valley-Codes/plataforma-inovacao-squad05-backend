import { ApiProperty } from '@nestjs/swagger';

export class ChallengeMatchResponseDto {
    @ApiProperty({ example: 'cmgsoqcxv0001opb02legac1h' })
    id: string;

    @ApiProperty({ example: 'Desafio Energia Limpa' })
    title: string;

    @ApiProperty({ example: 'Resolver problemas de energia limpa em pequenas cidades' })
    description: string;

    @ApiProperty({ example: 'Melhorar a resolução do problema X' })
    objectives: string


    @ApiProperty({ example: 'Sustentabilidade' })
    area: string;

    @ApiProperty({ example: 'Ajuda na economia de energia' })
    benefits: string

    @ApiProperty({ example: '2025-10-01T00:00:00.000Z' })
    startDate: Date;

    @ApiProperty({ example: '2025-12-31T23:59:59.000Z' })
    endDate: Date;

    @ApiProperty({ example: 'false' })
    isPublic: string

    @ApiProperty({ example: 'DRAFT' })
    status: string

    @ApiProperty({ example: 'cmgsonxjv0000op705adh32t0' })
    companyId: string;

    @ApiProperty({ example: 'cmgsonxmv0002op701f7o6cyv' })
    createdById: string

    @ApiProperty({ example: '2025-10-01T12:00:00.000Z' })
    createdAt: Date;

    @ApiProperty({ example: '2025-10-16T12:00:00.000Z' })
    updatedAt: Date;
}
export class MatchWithChallengeDto {
    @ApiProperty({ example: 'cmh3uqovx0000op045f55qcbw' })
    id: string;

    @ApiProperty({ example: 'cmgsoo2zl0001opogmkidfnkr' })
    startupId: string;

    @ApiProperty({ example: 'cmgsoqcxv0001opb02legac1h' })
    challengeId: string;

    @ApiProperty({ example: '2025-10-23T20:05:42.140Z' })
    createdAt: Date;

    @ApiProperty({ type: ChallengeMatchResponseDto })
    challenge: ChallengeMatchResponseDto;
}