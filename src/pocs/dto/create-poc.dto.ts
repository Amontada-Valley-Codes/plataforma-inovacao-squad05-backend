import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';
import { IsEnum, IsString } from 'class-validator';

export class CreatePOCDto {
    @ApiProperty({ example: 'Teste IoT Saúde' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
    @IsString()
    description: string;

    @ApiProperty({ example: 'clh8f3k0f0000abcd1234', description: 'ID do desafio' })
    @IsString()
    challengeId: string;

    @ApiProperty({ example: 'clh8f3k0f0000abcd5678', description: 'ID da startup' })
    @IsString()
    startupId: string;

    @ApiProperty({ enum: POCStatus, default: POCStatus.PENDING })
    @IsEnum(POCStatus)
    status?: POCStatus;
}
