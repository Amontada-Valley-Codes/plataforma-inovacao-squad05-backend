import { ApiProperty } from '@nestjs/swagger';

export class IdeaKanbanItemDto {
    @ApiProperty({
        example: 'cmhb2rxaf0003opmo4m18ms6w',
        description: 'ID da ideia',
    })
    id: string;

    @ApiProperty({
        example: 'Nova ideia sobre Z',
        description: 'Título da ideia',
    })
    title: string;

    @ApiProperty({
        example: 'Descrição detalhada da ideia',
        description: 'Descrição da ideia submetida',
    })
    description: string;

    @ApiProperty({
        example: 1,
        description: 'Quantidade de votos recebidos',
    })
    votes: number;

    @ApiProperty({
        example: 2,
        description: 'Quantidade de comentários feitos',
    })
    comments: number;

    @ApiProperty({
        example: {
            id: 'cmgsonxmv0002op701f7o6cyv',
            email: 'hubadmin@acme.com',
            name: 'Adm',
        },
        description: 'Usuário que criou a ideia',
    })
    createdBy: {
        id: string;
        email: string;
        name: string;
    };

    @ApiProperty({
        example: '2025-10-28T21:24:59.847Z',
        description: 'Data de criação da ideia',
    })
    createdAt: string;
}

export class KanbanResponseDto {
    @ApiProperty({
        description: 'Ideias que estão na fase de geração',
        type: [IdeaKanbanItemDto],
        example: [
            {
                id: 'cmhb2rxaf0003opmo4m18ms6w',
                title: 'Nova ideia sobre Z',
                description: 'Descrição atualizada',
                votes: 1,
                comments: 2,
                createdBy: {
                    id: 'cmgsonxmv0002op701f7o6cyv',
                    email: 'hubadmin@acme.com',
                    name: 'Adm',
                },
                createdAt: '2025-10-28T21:24:59.847Z',
            },
        ],
    })
    GENERATION: IdeaKanbanItemDto[];

    @ApiProperty({
        description: 'Ideias que estão na fase de triagem',
        type: [IdeaKanbanItemDto],
        example: [
            {
                id: 'cmhb2rr9s0001opmoxmv28zjx',
                title: 'Nova solução X',
                description: 'Descrição completa da ideia',
                votes: 0,
                comments: 0,
                createdBy: {
                    id: 'cmgsonxmv0002op701f7o6cyv',
                    email: 'hubadmin@acme.com',
                    name: 'Adm',
                },
                createdAt: '2025-10-28T21:24:52.045Z',
            },
        ],
    })
    TRIAGE: IdeaKanbanItemDto[];
}
