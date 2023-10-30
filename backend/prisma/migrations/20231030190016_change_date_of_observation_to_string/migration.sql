-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Observation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fungusId" INTEGER NOT NULL,
    "observerName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "lat" REAL NOT NULL,
    "long" REAL NOT NULL
);
INSERT INTO "new_Observation" ("date", "description", "fungusId", "id", "lat", "long", "observerName") SELECT "date", "description", "fungusId", "id", "lat", "long", "observerName" FROM "Observation";
DROP TABLE "Observation";
ALTER TABLE "new_Observation" RENAME TO "Observation";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
