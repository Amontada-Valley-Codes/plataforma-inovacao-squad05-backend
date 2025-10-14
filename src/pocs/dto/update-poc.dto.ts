import { ApiProperty } from '@nestjs/swagger';
import { POCStatus } from '@prisma/client';

export class UpdatePOCDto {
    @ApiProperty({ example: 'Teste IoT Saúde' })
    name?: string;

    @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
    description?: string;

    @ApiProperty({ enum: POCStatus })
    status?: POCStatus;
}
