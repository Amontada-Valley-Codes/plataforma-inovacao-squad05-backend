-- DropForeignKey
ALTER TABLE "public"."Challenge" DROP CONSTRAINT "Challenge_createdById_fkey";

-- AlterTable
ALTER TABLE "public"."Challenge" ALTER COLUMN "createdById" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Challenge" ADD CONSTRAINT "Challenge_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
