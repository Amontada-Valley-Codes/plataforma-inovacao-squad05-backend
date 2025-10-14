import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';

export class CreatePOCDto {
    @ApiProperty({ example: 'Teste IoT Saúde' })
    name: string;

    @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
    description: string;

    @ApiProperty({ example: 'clh8f3k0f0000abcd1234', description: 'ID do desafio' })
    challengeId: string;

    @ApiProperty({ example: 'clh8f3k0f0000abcd5678', description: 'ID da startup' })
    startupId: string;

    @ApiProperty({ enum: POCStatus, default: POCStatus.PENDING })
    status?: POCStatus;
}
