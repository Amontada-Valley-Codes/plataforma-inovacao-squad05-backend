/*
  Warnings:

  - You are about to drop the column `name` on the `Challenge` table. All the data in the column will be lost.
  - Added the required column `benefits` to the `Challenge` table without a default value. This is not possible if the table is not empty.
  - Added the required column `objectives` to the `Challenge` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Challenge` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Challenge" DROP COLUMN "name",
ADD COLUMN     "benefits" TEXT NOT NULL,
ADD COLUMN     "objectives" TEXT NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL;
