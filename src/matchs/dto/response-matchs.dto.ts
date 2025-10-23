import { ApiProperty } from "@nestjs/swagger"

export class MatchsResponseDto {
    @ApiProperty({ example: 'cmh3uqovx0000op045f55qcbw' })
    id: string

    @ApiProperty({ example: 'cmgsoqcxv0001opb02legac1h' })
    challengeId: string

    @ApiProperty({ example: 'cmgsoo2zl0001opogmkidfnkr' })
    startupId: string

    @ApiProperty({ example: '2025-10-23T20:05:42.140Z' })
    createdAt: string
}