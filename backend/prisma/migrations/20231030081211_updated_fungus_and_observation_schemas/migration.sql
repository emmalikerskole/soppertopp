/*
  Warnings:

  - You are about to drop the `Fungi` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `date` to the `Observation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Observation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fungusId` to the `Observation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lat` to the `Observation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `long` to the `Observation` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Fungi";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "FungusSpecies" (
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
    "description" TEXT,
    "characteristics" TEXT,
    "habitatAndPrevalence" TEXT,
    "similarSpecies" TEXT
);

-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Observation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fungusId" INTEGER NOT NULL,
    "observerName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "lat" REAL NOT NULL,
    "long" REAL NOT NULL
);
INSERT INTO "new_Observation" ("id", "observerName") SELECT "id", "observerName" FROM "Observation";
DROP TABLE "Observation";
ALTER TABLE "new_Observation" RENAME TO "Observation";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
