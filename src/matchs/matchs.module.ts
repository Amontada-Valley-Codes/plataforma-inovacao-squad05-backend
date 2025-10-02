import { Module } from '@nestjs/common';
import { MatchesService } from './matchs.service';
import { MatchesController } from './matchs.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [MatchesService],
  controllers: [MatchesController]
})
export class MatchsModule { }