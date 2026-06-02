'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { PageHeader } from '@/components/shared';
import { Upload } from 'lucide-react';
import { useState } from 'react';
import { useCargas } from '@/components/cargas/use-cargas';
import { CargasUploadZone } from '@/components/cargas/cargas-upload-zone';
import { CargasStats } from '@/components/cargas/cargas-stats';
import { CargasTable } from '@/components/cargas/cargas-table';

export default function CargasPage() {
	const { cargas, loading, refresh } = useCargas();
	const [isUploading, setIsUploading] = useState(false);

	async function handleUpload(file: File) {
		try {
			setIsUploading(true);

			const formData = new FormData();
			formData.append('file', file);

			const res = await fetch('/api/upload', {
				method: 'POST',
				body: formData,
			});

			if (!res.ok) {
				throw new Error('Error subiendo archivo');
			}

			await res.json();

			await refresh();
		} catch (error) {
			console.error('Error al subir archivo:', error);
			alert('Error procesando archivo');
		} finally {
			setIsUploading(false);
		}
	}

	return (
		<LayoutWrapper>
			<div className='p-8'>
				<PageHeader
					icon={Upload}
					title='Cargas de Citas'
					description='Sube archivos Excel con citas desde PANA, SAP o PLAY'
				/>

				<CargasUploadZone onUpload={handleUpload} isUploading={isUploading} />

				<CargasStats cargas={cargas} />

				<CargasTable cargas={cargas} loading={loading} />
			</div>
		</LayoutWrapper>
	);
}
