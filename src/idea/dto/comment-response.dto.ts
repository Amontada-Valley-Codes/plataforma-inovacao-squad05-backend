import { ApiProperty } from "@nestjs/swagger"

export class CommentReponseDto {
    @ApiProperty({ example: 'cmhb2rr9s0001opmoxmv28zjx' })
    id: string

    @ApiProperty({ example: 'Comentario da ideia' })
    contet: string

    @ApiProperty({ example: 'cmhb2rxaf0003opmo4m18ms6w' })
    ideaId: string

    @ApiProperty({ example: 'cmgsonxmv0002op701f7o6cyv' })
    userId: string

    @ApiProperty({ example: '2025-10-28T21:35:04.626Z' })
    createdAt: Date

    @ApiProperty({ example: { name: 'Administrador' } })
    user: {
        name: string
    }

}