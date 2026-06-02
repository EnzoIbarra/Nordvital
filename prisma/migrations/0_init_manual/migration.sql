-- CreateEnum
CREATE TYPE "RolUsuario" AS ENUM ('SUPER_ADMIN', 'ADMIN');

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
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "rol" "RolUsuario" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastAccessAt" TIMESTAMP(3),

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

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
    "usuarioId" TEXT NOT NULL,

    CONSTRAINT "Carga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cita" (
    "id" TEXT NOT NULL,
    "cargaId" TEXT NOT NULL,
    "fuente" "FuenteCita" NOT NULL,
    "pacienteNombre" TEXT NOT NULL,
    "pacienteDocumento" TEXT,
    "pacienteTelefono" TEXT,
    "pacienteEmail" TEXT,
    "fechaCita" TIMESTAMP(3) NOT NULL,
    "consultorio" TEXT,
    "sede" TEXT NOT NULL,
    "profesional" TEXT,
    "especialidad" TEXT,
    "estado" "EstadoCita" NOT NULL DEFAULT 'PENDIENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "codigoExterno" TEXT NOT NULL,
    "codigoMedico" TEXT,
    "codigoSede" TEXT,
    "tipoDocumento" TEXT,

    CONSTRAINT "Cita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mensaje" (
    "id" TEXT NOT NULL,
    "citaId" TEXT NOT NULL,
    "telefono" TEXT,
    "tipo" "TipoMensaje" NOT NULL,
    "estado" "EstadoMensaje" NOT NULL DEFAULT 'PENDIENTE',
    "twilioSid" TEXT,
    "codigo" TEXT,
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

-- CreateTable
CREATE TABLE "Cancelacion" (
    "id" TEXT NOT NULL,
    "citaId" TEXT NOT NULL,
    "mensajeId" TEXT,
    "twilioSid" TEXT,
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
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE INDEX "Carga_usuarioId_idx" ON "Carga"("usuarioId");

-- CreateIndex
CREATE INDEX "Cita_pacienteTelefono_idx" ON "Cita"("pacienteTelefono");

-- CreateIndex
CREATE INDEX "Cita_fechaCita_idx" ON "Cita"("fechaCita");

-- CreateIndex
CREATE INDEX "Cita_estado_idx" ON "Cita"("estado");

-- CreateIndex
CREATE INDEX "Cita_fuente_idx" ON "Cita"("fuente");

-- CreateIndex
CREATE INDEX "Cita_sede_idx" ON "Cita"("sede");

-- CreateIndex
CREATE UNIQUE INDEX "Cita_codigoExterno_fuente_key" ON "Cita"("codigoExterno", "fuente");

-- CreateIndex
CREATE UNIQUE INDEX "Mensaje_codigo_key" ON "Mensaje"("codigo");

-- CreateIndex
CREATE INDEX "Mensaje_twilioSid_idx" ON "Mensaje"("twilioSid");

-- CreateIndex
CREATE INDEX "Mensaje_telefono_idx" ON "Mensaje"("telefono");

-- CreateIndex
CREATE UNIQUE INDEX "Mensaje_citaId_tipo_key" ON "Mensaje"("citaId", "tipo");

-- CreateIndex
CREATE INDEX "Cancelacion_gestionada_idx" ON "Cancelacion"("gestionada");

-- CreateIndex
CREATE INDEX "Cancelacion_fechaCancelacion_idx" ON "Cancelacion"("fechaCancelacion");

-- CreateIndex
CREATE INDEX "Cancelacion_twilioSid_idx" ON "Cancelacion"("twilioSid");

-- AddForeignKey
ALTER TABLE "Carga" ADD CONSTRAINT "Carga_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cita" ADD CONSTRAINT "Cita_cargaId_fkey" FOREIGN KEY ("cargaId") REFERENCES "Carga"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mensaje" ADD CONSTRAINT "Mensaje_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "Cita"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RespuestaPaciente" ADD CONSTRAINT "RespuestaPaciente_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "Cita"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cancelacion" ADD CONSTRAINT "Cancelacion_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "Cita"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

