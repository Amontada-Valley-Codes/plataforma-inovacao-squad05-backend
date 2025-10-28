import { ApiProperty } from "@nestjs/swagger"

export class VoteResponseDto {
    @ApiProperty({ example: 'cmhb4sl1e0001op2gienbmjls' })
    id: string

    @ApiProperty({ example: 'cmhb2rr9s0001opmoxmv28zjx' })
    ideaId: string

    @ApiProperty({ example: 'cmgsonxmv0002op701f7o6cyv' })
    userId: string

    @ApiProperty({ example: '2025-10-28T22:21:29.837Z' })
    createdAt: Date
}

// {
//   "id": "cmhb4sl1e0001op2gienbmjls",
//   "ideaId": "cmhb2rr9s0001opmoxmv28zjx",
//   "userId": "cmgsonxmv0002op701f7o6cyv",
//   "createdAt": "2025-10-28T22:21:29.837Z"
// }