// import { PartialType } from '@nestjs/swagger';
// import { CreateIdeaDto } from './create-idea.dto';

// export class UpdateIdeaDto extends PartialType(CreateIdeaDto) { }

//--------------------------------------------------------------------------

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateIdeaDto {
  @ApiPropertyOptional({ example: 'Nova ideia sobre X' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'Descrição atualizada' })
  @IsOptional()
  @IsString()
  description?: string;

}
