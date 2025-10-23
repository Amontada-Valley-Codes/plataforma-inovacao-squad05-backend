import { ApiProperty } from '@nestjs/swagger';

export class CompanyResponseDto {
    @ApiProperty({ example: 'cmh3srkts0000optksjpx6wyb' })
    id: string

    @ApiProperty({ example: 'Empresa 01' })
    name: string

    @ApiProperty({ example: '2025-10-23T19:10:24.284Z' })
    createdAt: string
}
