import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';

export class POCDeleteResponseDto {
    @ApiProperty({ example: 'cmhcdzqt60001j3gky8hg4v6v' })
    id: string;

    @ApiProperty({ example: 'Teste IoT Saúde 20333' })
    name: string;

    @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
    description: string;

    @ApiProperty({ enum: POCStatus, example: POCStatus.PENDING })
    status: POCStatus;

    @ApiProperty({ example: 'cmh9cm2m30000j3sct4ch42nb', description: 'ID da empresa associada à POC' })
    companyId: string;

    @ApiProperty({ example: 'cmh9f3oz80001j3qkq4agbr3x', description: 'ID do desafio relacionado' })
    challengeId: string;

    @ApiProperty({ example: 'cmhav8wfv0000j3r8vrn2o90n', description: 'ID da startup que participa da POC' })
    startupId: string;

    @ApiProperty({ example: '2025-10-29T19:26:46.637Z' })
    createdAt: Date;

    @ApiProperty({ example: '2025-10-30T17:02:01.436Z' })
    updatedAt: Date;

    @ApiProperty({ example: '2025-10-30T17:10:00.000Z' })
    deletedAt: Date;

    @ApiProperty({ example: 'POC deletada com sucesso' })
    message: string;
}
