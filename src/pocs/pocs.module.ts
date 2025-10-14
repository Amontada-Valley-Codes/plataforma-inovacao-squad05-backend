import { Module } from '@nestjs/common';
import { PocsService } from './pocs.service';
import { PocsController } from './pocs.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [PocsService],
  controllers: [PocsController]
})
export class PocsModule { }
