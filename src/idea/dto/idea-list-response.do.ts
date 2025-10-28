import { ApiProperty } from "@nestjs/swagger"

export class IdeaListResponseDto {
    @ApiProperty({ example: 'cmhb2rxaf0003opmo4m18ms6w' })
    id: string

    @ApiProperty({ example: 'Titulo da ideia' })
    title: string

    @ApiProperty({ example: 'Descrição da ideia' })
    description: string

    @ApiProperty({ example: 'GENERATION' })
    status: string

    @ApiProperty({ example: 'cmhau19cp0003optoz80dwgti' })
    challengeId: string

    @ApiProperty({ example: 'cmgsonxmv0002op701f7o6cyv' })
    createdById: string

    @ApiProperty({ example: '2025-10-28T21:24:59.847Z' })
    createdAt: Date

    @ApiProperty({ example: '2025-10-28T21:24:59.847Z' })
    updateAt: Date

    @ApiProperty({ example: [{ id: 'cmhb2tkd60005opmoeuy9at3g', content: 'Conteudo da ideia', ideaId: 'cmhb2rxaf0003opmo4m18ms6w', userId: 'cmgsonxmv0002op701f7o6cyv', createdAt: '2025-10-28T21:26:16.411Z' }] })
    comments: [{
        id: string

        content: string

        ideaId: string

        userId: string

        createdAt: Date

        user: {
            id: string

            email: string

            name: string
        }
    }]
    @ApiProperty({ example: [{ id: 'cmhb2tsnz0007opmo5inkqrm1', ideaId: 'cmhb2rxaf0003opmo4m18ms6w', userId: 'cmgsonxmv0002op701f7o6cyv', createdAt: '2025-10-28T21:26:27.168Z' }] })
    votes: [{
        id: string

        ideaId: string

        userId: string

        createdAt: Date
    }]
    @ApiProperty({ example: { id: 'cmgsonxmv0002op701f7o6cyv', email: 'josemar@gmail.com', name: 'Josemar' } })
    createdBy: {
        id: string

        email: string

        name: string
    }
}

//     "createdBy": {
//       "id": "cmgsonxmv0002op701f7o6cyv",
//       "email": "hubadmin@acme.com",
//       "name": "Adm"
//     }
//   },

//   {
//     "id": "cmhb2rxaf0003opmo4m18ms6w",
//     "title": "Nova ideia sobre Z",
//     "description": "Descrição atualizada",
//     "status": "GENERATION",
//     "challengeId": "cmhau19cp0003optoz80dwgti",
//     "companyId": "cmgsonxjv0000op705adh32t0",
//     "createdById": "cmgsonxmv0002op701f7o6cyv",
//     "createdAt": "2025-10-28T21:24:59.847Z",
//     "updatedAt": "2025-10-28T21:33:57.578Z",
//     "comments": [
//       {
//         "id": "cmhb2tkd60005opmoeuy9at3g",
//         "content": "iDEIA FODA",
//         "ideaId": "cmhb2rxaf0003opmo4m18ms6w",
//         "userId": "cmgsonxmv0002op701f7o6cyv",
//         "createdAt": "2025-10-28T21:26:16.411Z",
//         "user": {
//           "id": "cmgsonxmv0002op701f7o6cyv",
//           "email": "hubadmin@acme.com",
//           "name": "Adm"
//         }
//       },
//     "votes": [
//       {
//         "id": "cmhb2tsnz0007opmo5inkqrm1",
//         "ideaId": "cmhb2rxaf0003opmo4m18ms6w",
//         "userId": "cmgsonxmv0002op701f7o6cyv",
//         "createdAt": "2025-10-28T21:26:27.168Z"
//       }
//     ],