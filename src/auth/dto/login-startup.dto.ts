import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class LoginStartupDto {
    @ApiProperty({ example: 'TechNova', description: 'Nome da startup' })
    @IsString()
    name: string;

    @ApiProperty({
        example: '12345678000101',
        description: 'CNPJ da startup.'
    })
    @IsString()
    @Length(14, 14, { message: 'CNPJ deve ter exatamente 14 caracteres' })
    cnpj: string;

}