-- CreateTable
CREATE TABLE "Cancelacion" (
    "id" TEXT NOT NULL,
    "citaId" TEXT NOT NULL,
    "pacienteNombre" TEXT NOT NULL,
    "pacienteTelefono" TEXT NOT NULL,
    "fechaCita" TIMESTAMP(3) NOT NULL,
    "sede" TEXT NOT NULL,
    "profesional" TEXT,
    "fuente" "FuenteCita" NOT NULL,
    "fechaCancelacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "gestionada" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cancelacion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Cancelacion_gestionada_idx" ON "Cancelacion"("gestionada");

-- CreateIndex
CREATE INDEX "Cancelacion_fechaCancelacion_idx" ON "Cancelacion"("fechaCancelacion");

-- AddForeignKey
ALTER TABLE "Cancelacion" ADD CONSTRAINT "Cancelacion_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "Cita"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
