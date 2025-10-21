import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LoginResponseDto {
    @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
    access_token: string;

    @ApiProperty({
        example: {
            userId: 'usr_001',
            name: 'Maria Silva',
            email: 'maria@greenfuture.com',
            role: 'MANAGER',
            companyId: 'cmp_123',
            companyName: 'GreenFuture',
        },
    })
    dataReturned: {
        userId: string;
        name: string;
        email: string;
        role: string;
        companyId: string;
        companyName: string;
    };
}
