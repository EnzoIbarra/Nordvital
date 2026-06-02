-- AlterTable
ALTER TABLE "Mensaje" ADD COLUMN     "telefono" TEXT;

-- CreateIndex
CREATE INDEX "Mensaje_telefono_idx" ON "Mensaje"("telefono");
