import { ApiProperty } from "@nestjs/swagger";

export class LoginStartupResponseDto {
    @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
    access_token: string;

        @ApiProperty({
        example: {
            startupId: 'stp_001',
            name: 'TechNova',
            cnpj: '12345678000101',
        },
    })
    dataReturned: {
        startupId: string;
        name: string;
        cnpj: string;   
    };
}