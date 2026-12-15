/*
  Warnings:

  - You are about to drop the column `email` on the `Local` table. All the data in the column will be lost.
  - Added the required column `cidade` to the `Local` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Local" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "cidade" TEXT NOT NULL
);
INSERT INTO "new_Local" ("id", "nome") SELECT "id", "nome" FROM "Local";
DROP TABLE "Local";
ALTER TABLE "new_Local" RENAME TO "Local";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
