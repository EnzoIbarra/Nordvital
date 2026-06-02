/*
  Warnings:

  - A unique constraint covering the columns `[codigoExterno]` on the table `Cita` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Cita" ADD COLUMN     "codigoExterno" TEXT,
ADD COLUMN     "codigoMedico" TEXT,
ADD COLUMN     "codigoSede" TEXT,
ADD COLUMN     "tipoDocumento" TEXT,
ALTER COLUMN "pacienteTelefono" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Cita_codigoExterno_key" ON "Cita"("codigoExterno");

-- CreateIndex
CREATE INDEX "Cita_fuente_idx" ON "Cita"("fuente");
