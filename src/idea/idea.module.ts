import { Module } from '@nestjs/common';
import { IdeasService } from './idea.service';
import { IdeasController } from './idea.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [IdeasService],
  controllers: [IdeasController]
})
export class IdeaModule { }
