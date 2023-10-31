/*
  Warnings:

  - Made the column `characteristics` on table `FungusSpecies` required. This step will fail if there are existing NULL values in that column.
  - Made the column `description` on table `FungusSpecies` required. This step will fail if there are existing NULL values in that column.
  - Made the column `habitatAndPrevalence` on table `FungusSpecies` required. This step will fail if there are existing NULL values in that column.
  - Made the column `similarSpecies` on table `FungusSpecies` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_FungusSpecies" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "latinName" TEXT NOT NULL,
    "division" TEXT NOT NULL,
    "class" TEXT NOT NULL,
    "order" TEXT NOT NULL,
    "family" TEXT NOT NULL,
    "genus" TEXT NOT NULL,
    "subgenus" TEXT NOT NULL,
    "riskLevel" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "characteristics" TEXT NOT NULL,
    "habitatAndPrevalence" TEXT NOT NULL,
    "similarSpecies" TEXT NOT NULL
);
INSERT INTO "new_FungusSpecies" ("characteristics", "class", "description", "division", "family", "genus", "habitatAndPrevalence", "id", "latinName", "name", "order", "riskLevel", "similarSpecies", "subgenus") SELECT "characteristics", "class", "description", "division", "family", "genus", "habitatAndPrevalence", "id", "latinName", "name", "order", "riskLevel", "similarSpecies", "subgenus" FROM "FungusSpecies";
DROP TABLE "FungusSpecies";
ALTER TABLE "new_FungusSpecies" RENAME TO "FungusSpecies";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
