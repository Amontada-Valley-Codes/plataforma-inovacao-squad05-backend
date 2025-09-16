import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
    @ApiProperty({
        example: 'hubadmin@acme.com',
        description: 'Email do usuário.'
    })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'admin123', description: 'Senha do usuário' })
    @IsString()
    password: string;
}