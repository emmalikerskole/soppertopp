-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Fungi" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "latinName" TEXT NOT NULL,
    "division" TEXT,
    "class" TEXT,
    "order" TEXT,
    "family" TEXT,
    "genus" TEXT,
    "subgenus" TEXT,
    "riskLevel" TEXT,
    "description" TEXT NOT NULL,
    "characteristics" TEXT,
    "habitatAndPrevalence" TEXT,
    "similarSpecies" TEXT
);
INSERT INTO "new_Fungi" ("characteristics", "class", "description", "division", "family", "genus", "habitatAndPrevalence", "id", "latinName", "name", "order", "riskLevel", "similarSpecies", "subgenus") SELECT "characteristics", "class", "description", "division", "family", "genus", "habitatAndPrevalence", "id", "latinName", "name", "order", "riskLevel", "similarSpecies", "subgenus" FROM "Fungi";
DROP TABLE "Fungi";
ALTER TABLE "new_Fungi" RENAME TO "Fungi";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
