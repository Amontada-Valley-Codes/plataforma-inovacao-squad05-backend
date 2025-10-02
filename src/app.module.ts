import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { CompaniesModule } from './companies/companies.module';
import { ChallengesModule } from './challenges/challenges.module';
import { IdeaModule } from './idea/idea.module';
import { StartupsModule } from './startups/startups.module';
import { MatchsModule } from './matchs/matchs.module';
@Module({
  imports: [PrismaModule, AuthModule, UserModule, CompaniesModule, ChallengesModule, IdeaModule, StartupsModule, MatchsModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
