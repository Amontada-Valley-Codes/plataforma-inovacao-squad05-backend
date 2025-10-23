import { ApiProperty } from "@nestjs/swagger"

export class IdeaResponseDto {
    @ApiProperty({ example: 'clh8f3k0f0000abcd1234' })
    id: string

    @ApiProperty({ example: 'Nova solução para esse super desafio' })
    title: string

    @ApiProperty({ example: 'Super descrição da ideia' })
    description: string

    @ApiProperty({ example: 'GENERATION' })
    status: string

    @ApiProperty({ example: 'clh8f3k0f0000abcd14321' })
    challengeId: string

    @ApiProperty({ example: 'clh8f3k0f0000abcd5678' })
    companyid: string

    @ApiProperty({ example: 'clh8f3k0f0000abcd9999' })
    createdById: string

    @ApiProperty({ example: '2025-10-01T00:00:00.000Z' })
    createdAt: string

    @ApiProperty({ example: '2025-10-01T00:01:00.000Z' })
    updateAt: string

    @ApiProperty({ example: { name: 'Josemar' } })
    createdBy: { name: string }
}