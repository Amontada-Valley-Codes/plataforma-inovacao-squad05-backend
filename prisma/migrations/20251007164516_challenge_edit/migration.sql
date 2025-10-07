/*
  Warnings:

  - You are about to drop the column `name` on the `Challenge` table. All the data in the column will be lost.
  - Added required columns `benefits`, `objectives`, and `title` to the `Challenge` table with default values.
*/

-- AlterTable
ALTER TABLE "public"."Challenge"
DROP COLUMN "name",
ADD COLUMN "benefits" TEXT DEFAULT '' NOT NULL,
ADD COLUMN "objectives" TEXT DEFAULT '' NOT NULL,
ADD COLUMN "title" TEXT DEFAULT '' NOT NULL;
