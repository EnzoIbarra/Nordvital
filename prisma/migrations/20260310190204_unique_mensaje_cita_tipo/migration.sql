/*
  Warnings:

  - A unique constraint covering the columns `[citaId,tipo]` on the table `Mensaje` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Mensaje_citaId_tipo_key" ON "Mensaje"("citaId", "tipo");
