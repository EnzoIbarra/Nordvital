/**
 * ARCHIVO EJEMPLO
 * 
 * Este es un ejemplo de cómo implementar el endpoint GET /api/stats
 * Una vez configurada la base de datos con Prisma, reemplaza el contenido
 * real en app/api/stats/route.ts
 */

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; // Crea este archivo con: export const prisma = new PrismaClient()

export async function GET() {
  try {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const manana = new Date(hoy);
    manana.setDate(manana.getDate() + 1);

    // Obtener citas de hoy
    const citasHoy = await prisma.cita.findMany({
      where: {
        fechaCita: {
          gte: hoy,
          lt: manana,
        },
      },
    });

    // Contabilizar por estado
    const confirmadas = citasHoy.filter((c) => c.estado === 'CONFIRMADA').length;
    const canceladas = citasHoy.filter((c) => c.estado === 'CANCELADA').length;
    const pendientes = citasHoy.filter((c) => c.estado === 'PENDIENTE').length;
    const noResponde = citasHoy.filter((c) => c.estado === 'NO_RESPONDE').length;

    // Obtener mensajes de hoy
    const mensajesHoy = await prisma.mensajeEnviado.findMany({
      where: {
        createdAt: {
          gte: hoy,
          lt: manana,
        },
      },
    });

    const mensajesEnviados = mensajesHoy.filter((m) => m.estado === 'ENVIADO').length;
    const mensajesPendientes = mensajesHoy.filter((m) => m.estado === 'PENDIENTE').length;
    const mensajesFallidos = mensajesHoy.filter((m) => m.estado === 'FALLIDO').length;

    return NextResponse.json({
      citas: {
        total: citasHoy.length,
        confirmadas,
        canceladas,
        pendientes,
        noResponde,
      },
      mensajes: {
        enviados: mensajesEnviados,
        pendientes: mensajesPendientes,
        fallidos: mensajesFallidos,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error en /api/stats:', error);
    return NextResponse.json(
      { error: 'Error al obtener estadísticas' },
      { status: 500 }
    );
  }
}
