/*
  Warnings:

  - A unique constraint covering the columns `[codigoExterno,fuente]` on the table `Cita` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Cita_codigoExterno_fuente_key" ON "Cita"("codigoExterno", "fuente");
