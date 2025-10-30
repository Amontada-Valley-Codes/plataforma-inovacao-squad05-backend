import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEnum } from 'class-validator';
import { POCStatus } from '@prisma/client';

export class UpdatePOCDto {
  @ApiProperty({ example: 'Teste IoT Saúde' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'Teste de sensores remotos em hospital' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: POCStatus })
  @IsOptional()
  @IsEnum(POCStatus)
  status?: POCStatus;
}
