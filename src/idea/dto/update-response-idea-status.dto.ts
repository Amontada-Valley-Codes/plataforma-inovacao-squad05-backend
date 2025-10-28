import { ApiProperty } from "@nestjs/swagger";

export class UpdateResponseIdeaStatusDto {
    @ApiProperty({ example: 1 })
    updated: number
}
