import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { IdeaStatus } from '@prisma/client';

export class UpdateIdeaStatusDto {
    @ApiProperty({ enum: IdeaStatus })
    @IsEnum(IdeaStatus)
    status: IdeaStatus;
}
