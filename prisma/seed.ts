import {
	PrismaClient,
	RolUsuario,
	FuenteCita,
	EstadoCita,
	EstadoCarga,
} from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
	const passwordHash = await bcrypt.hash('SuperAdmin123!', 10);

	const superAdmin = await prisma.usuario.upsert({
		where: { email: 'superadmin@nordvital.com' },
		update: {},
		create: {
			nombre: 'Super Admin',
			email: 'superadmin@nordvital.com',
			passwordHash,
			rol: RolUsuario.SUPER_ADMIN,
		},
	});

	const carga = await prisma.carga.create({
		data: {
			nombreArchivo: 'test.xlsx',
			tipoFuente: FuenteCita.PANA,
			totalCitas: 1,
			citasNuevas: 1,
			citasDuplicadas: 0,
			estado: EstadoCarga.COMPLETADO,
			usuarioId: superAdmin.id,
		},
	});

	const manana = new Date();
	manana.setDate(manana.getDate() + 1);

	await prisma.cita.create({
		data: {
			codigoExterno: 'SEED_TEST_001',
			cargaId: carga.id,
			fuente: FuenteCita.PANA,
			pacienteNombre: 'Leonel Scaloni',
			pacienteDocumento: '12345678',
			pacienteTelefono: '5493513968055',
			pacienteEmail: 'leonel@test.com',
			fechaCita: manana,
			consultorio: '101',
			sede: 'Sede Norte',
			profesional: 'Dr. Gomez',
			especialidad: 'Medicina General',
			estado: EstadoCita.PENDIENTE,
		},
	});

	console.log('Seed completo con cita futura');
}

main()
	.catch((error) => {
		console.error(error);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
