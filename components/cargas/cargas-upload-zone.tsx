'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Upload, Loader } from 'lucide-react';
import { useState } from 'react';

interface Props {
	onUpload: (file: File) => void;
	isUploading: boolean;
}

export function CargasUploadZone({ onUpload, isUploading }: Props) {
	const [isDragging, setIsDragging] = useState(false);

	const handleDragOver = (e: React.DragEvent) => {
		e.preventDefault();
		setIsDragging(true);
	};

	const handleDragLeave = () => {
		setIsDragging(false);
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		setIsDragging(false);

		const files = Array.from(e.dataTransfer.files).filter((file) =>
			/\.xlsx?$/.test(file.name),
		);

		if (files.length > 0) {
			onUpload(files[0]);
		}
	};

	const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || []);
		if (files.length > 0) {
			onUpload(files[0]);
		}
	};

	return (
		<Card
			className={`mb-8 border-2 border-dashed transition-colors ${
				isDragging
					? 'border-primary bg-primary/5'
					: 'border-muted-foreground/20'
			}`}
			onDragOver={handleDragOver}
			onDragLeave={handleDragLeave}
			onDrop={handleDrop}
		>
			<CardContent className='p-8'>
				<div className='text-center'>
					{isUploading ? (
						<div className='flex flex-col items-center gap-3'>
							<Loader className='w-10 h-10 text-primary animate-spin' />
							<p className='text-sm font-medium'>Procesando archivo...</p>
						</div>
					) : (
						<>
							<div className='bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4'>
								<Upload className='w-6 h-6 text-primary' />
							</div>
							<h3 className='font-semibold mb-1'>Arrastra tu archivo aquí</h3>
							<p className='text-sm text-muted-foreground mb-4'>
								O haz clic para seleccionar
							</p>
							<input
								type='file'
								accept='.xlsx,.xls'
								onChange={handleFileInput}
								className='hidden'
								id='file-input'
							/>
							<label
								htmlFor='file-input'
								className='inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg cursor-pointer hover:opacity-90 transition-opacity font-medium text-sm'
							>
								Seleccionar archivo
							</label>
							<p className='text-xs text-muted-foreground mt-3'>
								Formatos soportados: .xlsx, .xls — La fuente (PANA, SAP, PLAY)
								se detecta automáticamente
							</p>
						</>
					)}
				</div>
			</CardContent>
		</Card>
	);
}
