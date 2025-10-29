import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';

export class POCResponseByIdDto {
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
        description: 'Informações do desafio vinculado à POC',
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

    @ApiProperty({
        description: 'Startup vinculada à POC',
        example: {
            id: 'cmhav8wfv0000j3r8vrn2o90n',
            name: 'TechNova',
            cnpj: '12345678000101',
            segment: 'Saúde',
            problems: 'Monitoramento remoto de pacientes',
            technologies: ['IoT', 'AI'],
            stage: 'OPERACAO',
            location: 'São Paulo - SP',
            founders: ['João Silva', 'Maria Santos'],
            pitch: 'Startup focada em IoT para saúde preventiva.',
            links: {
                deck: 'link-deck',
                demo: 'link-demo',
                site: 'https://technova.com',
            },
            createdAt: '2025-10-28T17:54:14.970Z',
            updatedAt: '2025-10-28T17:54:14.970Z',
        },
    })
    startup: {
        id: string;
        name: string;
        cnpj: string;
        segment: string;
        problems: string;
        technologies: string[];
        stage: string;
        location: string;
        founders: string[];
        pitch: string;
        links: {
            deck: string;
            demo: string;
            site: string;
        };
        createdAt: Date;
        updatedAt: Date;
    };

    @ApiProperty({
        description: 'Empresa proprietária da POC',
        example: {
            id: 'cmh9cm2m30000j3sct4ch42nb',
            name: 'Acme Corp',
            createdAt: '2025-10-27T16:24:50.616Z',
        },
    })
    company: {
        id: string;
        name: string;
        createdAt: Date;
    };
}
