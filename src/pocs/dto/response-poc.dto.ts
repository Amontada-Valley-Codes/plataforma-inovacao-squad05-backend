import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';

export class POCResponseDto {
    @ApiProperty({ example: 'poc123abc456def' })
    id: string;

    @ApiProperty({ example: 'Teste IoT Saúde' })
    name: string;

    @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
    description: string;

    @ApiProperty({ example: 'clh8f3k0f0000abcd1234', description: 'ID do desafio relacionado' })
    challengeId: string;

    @ApiProperty({ example: 'clh8f3k0f0000abcd5678', description: 'ID da startup que participa da POC' })
    startupId: string;

    @ApiProperty({ enum: POCStatus, example: POCStatus.PENDING })
    status: POCStatus;

    @ApiProperty({ example: '2025-10-01T10:00:00.000Z' })
    createdAt: Date;

    @ApiProperty({ example: '2025-10-15T18:30:00.000Z' })
    updatedAt: Date;

    
    @ApiProperty({
        example: { title: 'Desafio de Inovação Sustentável' },
        description: 'Desafio ao qual esta POC está associada',
    })
    challenge?: { title: string };
    
    @ApiProperty({
        example: { name: 'Startup InovaTech' },
        description: 'Informações resumidas da startup vinculada',
    })
    startup?: { name: string };
}
