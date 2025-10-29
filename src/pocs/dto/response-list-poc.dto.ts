import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';

export class POCListResponseDto {
    @ApiProperty({ example: 'cmhcdzqt60001j3gky8hg4v6v' })
    id: string;

    @ApiProperty({ example: 'Teste IoT Saúde' })
    name: string;

    @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
    description: string;

    @ApiProperty({ enum: POCStatus, example: POCStatus.PENDING })
    status: POCStatus;

    @ApiProperty({ example: 'cmh9cm2m30000j3sct4ch42nb' })
    companyId: string;

    @ApiProperty({ example: 'cmh9f3oz80001j3qkq4agbr3x' })
    challengeId: string;

    @ApiProperty({ example: 'cmhav8wfv0000j3r8vrn2o90n' })
    startupId: string;

    @ApiProperty({ example: '2025-10-29T19:26:46.637Z' })
    createdAt: Date;

    @ApiProperty({ example: '2025-10-29T19:26:46.637Z' })
    updatedAt: Date;

    @ApiProperty({
        description: 'Desafio relacionado à POC',
        example: {
            id: 'cmh9f3oz80001j3qkq4agbr3x',
            title: 'Desafio Sustentabilidade 2025',
            description: 'Resolver problema X',
            objectives: 'Melhorar a resolução do problema X',
            area: 'Sustentabilidade',
            benefits: '1100 R$ ANUAL',
            startDate: '2025-09-01T00:00:00.000Z',
            endDate: '2025-10-01T00:00:00.000Z',
            isPublic: false,
            status: 'DRAFT',
            companyId: 'cmh9cm2m30000j3sct4ch42nb',
            createdById: 'cmh9cm2u40002j3scyph29tnx',
            createdAt: '2025-10-27T17:34:31.972Z',
            updatedAt: '2025-10-27T17:34:31.972Z',
        },
    })
    challenge: {
        id: string;
        title: string;
        description: string;
        objectives: string;
        area: string;
        benefits: string;
        startDate: Date;
        endDate: Date;
        isPublic: boolean;
        status: string;
        companyId: string;
        createdById: string;
        createdAt: Date;
        updatedAt: Date;
    };
}
