import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { isEnum, IsEnum, IsString } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'Jose', description: 'Nome do usuário' })
    @IsString()
    name: string

    @ApiProperty({ example: 'jose@empresa.com', description: 'Email do usuário' })
    @IsString()
    email: string;

    @ApiProperty({ example: '123456', description: 'Senha de acesso' })
    @IsString()
    password: string;

    @ApiProperty({
        example: 'MANAGER',
        enum: ['COMMON', 'EVALUATOR', 'MANAGER'],
        description: 'Nível do usuário',
    })
    @IsEnum(Role)
    role: 'COMMON' | 'EVALUATOR' | 'MANAGER';

    @ApiProperty({
        example: 'uuid-da-empresa',
        description: 'ID da empresa (somente HUB_ADMIN precisa informar)',
        required: false,
    })
    @IsString()
    companyId?: string;
}
