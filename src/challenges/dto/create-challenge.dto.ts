import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { ChallengeStatus } from '@prisma/client';

export class CreateChallengeDto {
    @ApiProperty({ example: 'Desafio Sustentabilidade 2025' })
    @IsString()
    title: string;

    @ApiProperty({ example: 'Resolver problema X' })
    @IsString()
    description: string;

    @ApiProperty({ example: 'Melhorar a resolução do problema X' })
    @IsString()
    objectives: string

    @ApiProperty({ example: 'Sustentabilidade' })
    @IsString()
    area: string;

    @ApiProperty({ example: '1100 R$ ANUAL' })
    @IsString()
    benefits: string

    @ApiProperty({ example: '2025-09-01T00:00:00.000Z' })
    @IsDateString()
    startDate: string;

    @ApiProperty({ example: '2025-10-01T00:00:00.000Z' })
    @IsDateString()
    endDate: string;

    @ApiProperty({ example: false, description: 'Público = true / Interno = false' })
    @IsBoolean()
    isPublic: boolean;

    @ApiProperty({ enum: ChallengeStatus, required: false })
    @IsOptional()
    @IsEnum(ChallengeStatus)
    status?: ChallengeStatus;
}
