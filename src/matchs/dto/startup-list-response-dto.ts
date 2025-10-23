import { ApiProperty } from '@nestjs/swagger';

export class StartupLinksDto {
    @ApiProperty({
        description: 'Site da startup',
        example: 'https://greenfuture.com',
    })
    site: string;
}

export class StartupResponseDto {
    @ApiProperty({ example: 'cmgsoo2zl0001opogmkidfnkr' })
    id: string;

    @ApiProperty({ example: 'GreenFuture' })
    name: string;

    @ApiProperty({ example: '98765432000155' })
    cnpj: string;

    @ApiProperty({ example: 'Energia' })
    segment: string;

    @ApiProperty({ example: 'Energia limpa e renovável' })
    problems: string;

    @ApiProperty({ type: [String], example: ['Solar', 'Blockchain'] })
    technologies: string[];

    @ApiProperty({ example: 'TRACAO' })
    stage: string;

    @ApiProperty({ example: 'Curitiba - PR' })
    location: string;

    @ApiProperty({ type: [String], example: ['Lucas Lima', 'Carla Souza'] })
    founders: string[];

    @ApiProperty({ example: 'Energia sustentável com rastreabilidade blockchain.' })
    pitch: string;

    @ApiProperty({ type: StartupLinksDto, example: { site: 'https://greenfuture.com' } })
    links: StartupLinksDto;

    @ApiProperty({ example: '2025-10-16T00:30:14.817Z' })
    createdAt: Date;

    @ApiProperty({ example: '2025-10-16T00:30:14.817Z' })
    updatedAt: Date;
}

export class MatchWithStartupDto {
    @ApiProperty({ example: 'cmh3uqovx0000op045f55qcbw' })
    id: string;

    @ApiProperty({ example: 'cmgsoqcxv0001opb02legac1h' })
    challengeId: string;

    @ApiProperty({ example: 'cmgsoo2zl0001opogmkidfnkr' })
    startupId: string;

    @ApiProperty({ example: '2025-10-23T20:05:42.140Z' })
    createdAt: Date;

    @ApiProperty({ type: StartupResponseDto })
    startup: StartupResponseDto;
}
