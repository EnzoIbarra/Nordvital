-- CreateEnum
CREATE TYPE "EstadoCita" AS ENUM ('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'NO_RESPONDE');

-- CreateEnum
CREATE TYPE "EstadoMensaje" AS ENUM ('PENDIENTE', 'ENVIADO', 'FALLIDO');

-- CreateEnum
CREATE TYPE "FuenteCita" AS ENUM ('PANA', 'SAP', 'PLAY');

-- CreateEnum
CREATE TYPE "TipoMensaje" AS ENUM ('ASIGNACION', 'DIA_ANTES', 'TRES_HORAS');

-- CreateEnum
CREATE TYPE "EstadoCarga" AS ENUM ('PROCESANDO', 'COMPLETADO', 'ERROR');

-- CreateEnum
CREATE TYPE "IntencionRespuesta" AS ENUM ('CONFIRMAR', 'CANCELAR', 'DESCONOCIDO');

-- CreateTable
CREATE TABLE "Carga" (
    "id" TEXT NOT NULL,
    "nombreArchivo" TEXT NOT NULL,
    "tipoFuente" "FuenteCita" NOT NULL,
    "totalCitas" INTEGER NOT NULL,
    "citasNuevas" INTEGER NOT NULL,
    "citasDuplicadas" INTEGER NOT NULL,
    "estado" "EstadoCarga" NOT NULL,
    "errorDetalle" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Carga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cita" (
    "id" TEXT NOT NULL,
    "cargaId" TEXT NOT NULL,
    "fuente" "FuenteCita" NOT NULL,
    "pacienteNombre" TEXT NOT NULL,
    "pacienteDocumento" TEXT,
    "pacienteTelefono" TEXT NOT NULL,
    "pacienteEmail" TEXT,
    "fechaCita" TIMESTAMP(3) NOT NULL,
    "consultorio" TEXT,
    "sede" TEXT NOT NULL,
    "profesional" TEXT,
    "especialidad" TEXT,
    "estado" "EstadoCita" NOT NULL DEFAULT 'PENDIENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mensaje" (
    "id" TEXT NOT NULL,
    "citaId" TEXT NOT NULL,
    "tipo" "TipoMensaje" NOT NULL,
    "estado" "EstadoMensaje" NOT NULL DEFAULT 'PENDIENTE',
    "twilioSid" TEXT,
    "enviarEn" TIMESTAMP(3) NOT NULL,
    "enviadoAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Mensaje_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RespuestaPaciente" (
    "id" TEXT NOT NULL,
    "citaId" TEXT NOT NULL,
    "mensajeId" TEXT,
    "telefonoFrom" TEXT NOT NULL,
    "contenidoRaw" TEXT NOT NULL,
    "intencion" "IntencionRespuesta" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RespuestaPaciente_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Cita_pacienteTelefono_idx" ON "Cita"("pacienteTelefono");

-- CreateIndex
CREATE INDEX "Cita_fechaCita_idx" ON "Cita"("fechaCita");

-- CreateIndex
CREATE INDEX "Cita_estado_idx" ON "Cita"("estado");

-- AddForeignKey
ALTER TABLE "Cita" ADD CONSTRAINT "Cita_cargaId_fkey" FOREIGN KEY ("cargaId") REFERENCES "Carga"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mensaje" ADD CONSTRAINT "Mensaje_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "Cita"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RespuestaPaciente" ADD CONSTRAINT "RespuestaPaciente_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "Cita"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
