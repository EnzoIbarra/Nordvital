'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserPlus, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

export function CreateAdminDialog() {
	const [open, setOpen] = useState(false);

	const [nombre, setNombre] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const [showPassword, setShowPassword] = useState(false);

	const [errors, setErrors] = useState({
		nombre: '',
		email: '',
		password: '',
	});

	async function handleCreate() {
		const nameRegex = /^[a-zA-Z0-9]{2,}$/;
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const passwordRegex =
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

		if (!nameRegex.test(nombre)) {
			toast.error(
				'El nombre debe tener al menos 2 caracteres y no contener espacios ni caracteres especiales.',
			);
			return;
		}
		if (!emailRegex.test(email)) {
			toast.error('Por favor, ingresa un correo electrónico válido.');
			return;
		}
		if (!passwordRegex.test(password)) {
			toast.error(
				'La contraseña debe tener al menos 6 caracteres, incluyendo mayúsculas, minúsculas, números y caracteres especiales.',
			);
			return;
		}

		await fetch('/api/admins', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				nombre,
				email,
				password,
			}),
		});

		setOpen(false);
		location.reload();
	}

	return (
		<>
			<Button className='gap-2 cursor-pointer' onClick={() => setOpen(true)}>
				<UserPlus className='w-4 h-4' />
				Agregar Admin
			</Button>

			{open && (
				<div className='fixed inset-0 flex items-center justify-center bg-black/40 z-50'>
					<div className='bg-card p-6 rounded-xl w-105 space-y-4'>
						<h2 className='text-lg font-semibold'>Crear Administrador</h2>

						<Input
							placeholder='Nombre'
							value={nombre}
							onChange={(e) => {
								const value = e.target.value;
								setNombre(value);

								const nameRegex = /^[a-zA-Z0-9]{2,}$/;

								setErrors((prev) => ({
									...prev,
									nombre: nameRegex.test(value)
										? ''
										: 'Mínimo 2 caracteres, sin espacios ni especiales',
								}));
							}}
						/>
						{errors.nombre && (
							<p className='text-xs text-red-500'>{errors.nombre}</p>
						)}

						<Input
							placeholder='Email'
							value={email}
							onChange={(e) => {
								const value = e.target.value;
								setEmail(value);

								const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

								setErrors((prev) => ({
									...prev,
									email: emailRegex.test(value)
										? ''
										: 'Formato de correo electrónico inválido',
								}));
							}}
						/>
						{errors.email && (
							<p className='text-xs text-red-500'>{errors.email}</p>
						)}

						<div className='relative'>
							<Input
								type={showPassword ? 'text' : 'password'}
								placeholder='Password'
								value={password}
								onChange={(e) => {
									const value = e.target.value;
									setPassword(value);

									const passwordRegex =
										/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

									setErrors((prev) => ({
										...prev,
										password: passwordRegex.test(value)
											? ''
											: 'Mínimo 6 caracteres, incluyendo mayúsculas, minúsculas, números y caracteres especiales',
									}));
								}}
								className='pr-10'
							/>

							<button
								type='button'
								onClick={() => setShowPassword((prev) => !prev)}
								className='absolute right-3 top-2.5 text-muted-foreground'
							>
								{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
							</button>
						</div>

						{errors.password && (
							<p className='text-xs text-red-500'>{errors.password}</p>
						)}

						<div className='flex justify-end gap-2'>
							<Button
								className='hover:text-white bg-gray-200 text-black hover:bg-stone-800/95 cursor-pointer'
								onClick={() => setOpen(false)}
							>
								Cancelar
							</Button>

							<Button
								onClick={handleCreate}
								className='hover:bg-teal-600 cursor-pointer'
							>
								Crear Admin
							</Button>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
