import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateIdeaDto {
    @ApiProperty({ example: 'Nova solução X' })
    @IsString()
    title: string;

    @ApiProperty({ example: 'Descrição completa da ideia' })
    @IsString()
    description: string;

    @ApiProperty({ example: 'uuid-do-challenge' })
    @IsString()
    challengeId: string;
}
