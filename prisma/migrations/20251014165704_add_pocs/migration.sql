-- CreateEnum
CREATE TYPE "public"."POCStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED');

-- AlterTable
ALTER TABLE "public"."Challenge" ALTER COLUMN "benefits" DROP DEFAULT,
ALTER COLUMN "objectives" DROP DEFAULT,
ALTER COLUMN "title" DROP DEFAULT;

-- CreateTable
CREATE TABLE "public"."POC" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "public"."POCStatus" NOT NULL DEFAULT 'PENDING',
    "companyId" TEXT NOT NULL,
    "challengeId" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "POC_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."POC" ADD CONSTRAINT "POC_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."POC" ADD CONSTRAINT "POC_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenge"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."POC" ADD CONSTRAINT "POC_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "public"."Startup"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
