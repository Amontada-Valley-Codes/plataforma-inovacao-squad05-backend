import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { CompaniesModule } from './companies/companies.module';
import { ChallengesModule } from './challenges/challenges.module';
import { IdeaModule } from './idea/idea.module';

@Module({
  imports: [PrismaModule, AuthModule, UserModule, CompaniesModule, ChallengesModule, IdeaModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
