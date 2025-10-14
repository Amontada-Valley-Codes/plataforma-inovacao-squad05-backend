import { Module } from '@nestjs/common';
import { POCsService } from './pocs.service';
import { POCsController } from './pocs.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [POCsService],
  controllers: [POCsController]
})
export class PocsModule { }
