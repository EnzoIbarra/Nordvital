/*
  Warnings:

  - A unique constraint covering the columns `[codigo]` on the table `Mensaje` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Cancelacion" ADD COLUMN     "mensajeId" TEXT,
ADD COLUMN     "twilioSid" TEXT;

-- AlterTable
ALTER TABLE "Mensaje" ADD COLUMN     "codigo" TEXT;

-- CreateIndex
CREATE INDEX "Cancelacion_twilioSid_idx" ON "Cancelacion"("twilioSid");

-- CreateIndex
CREATE UNIQUE INDEX "Mensaje_codigo_key" ON "Mensaje"("codigo");

-- CreateIndex
CREATE INDEX "Mensaje_twilioSid_idx" ON "Mensaje"("twilioSid");
