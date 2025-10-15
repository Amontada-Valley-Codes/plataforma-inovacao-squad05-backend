-- AlterTable (coluna opcional para não quebrar registros antigos)
ALTER TABLE "public"."Challenge" ADD COLUMN "createdById" TEXT;

-- AddForeignKey
ALTER TABLE "public"."Challenge"
ADD CONSTRAINT "Challenge_createdById_fkey"
FOREIGN KEY ("createdById") REFERENCES "public"."User"("id")
ON DELETE RESTRICT
ON UPDATE CASCADE;
