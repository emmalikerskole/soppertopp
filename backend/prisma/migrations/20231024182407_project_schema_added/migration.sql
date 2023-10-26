/*
  Warnings:

  - Added the required column `characteristics` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `class` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `division` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `genus` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `habitatAndPrevalence` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `latinName` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `order` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `riskLevel` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `similarSpecies` to the `Fungi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subgenus` to the `Fungi` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Fungi" (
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
INSERT INTO "new_Fungi" ("description", "family", "id", "name") SELECT "description", "family", "id", "name" FROM "Fungi";
DROP TABLE "Fungi";
ALTER TABLE "new_Fungi" RENAME TO "Fungi";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
