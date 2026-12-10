import { Elysia } from 'elysia'
import { BadApiService } from './service'

export const badApi = new Elysia({ prefix: '/bad' })
	.guard({
		detail: {
			tags: ['Bad API']
		}
	})
	.post(
		'/getProducts',
		async () => {
			const list = await BadApiService.fetchAll()
			return {
				status: 'success',
				total: list.length,
				data: list
			}
		},
		{
			detail: {
				summary: 'Ambil daftar produk pakai POST',
				description:
					'Menggunakan metode HTTP POST dan kata kerja di URL (getProducts) hanya untuk membaca data, sehingga tidak bisa di-cache oleh klien maupun proxy.'
			}
		}
	)
	.post(
		'/createProduct',
		async ({ body }) => {
			const id = await BadApiService.insertNew(body as any)
			return {
				status: 'success',
				inserted_id: id
			}
		},
		{
			detail: {
				summary: 'Tambah produk tanpa validasi & status salah',
				description:
					'Menerima payload bebas tanpa skema validasi, nama field tidak konsisten, dan mengembalikan status 200 OK, sebaiknya menggunakan 201 Created.'
			}
		}
	)
	.get(
		'/deleteProduct',
		async ({ query }) => {
			const id = Number(query.id)
			if (!id) {
				return { status: 'error', message: 'ID wajib angka' }
			}

			await BadApiService.removeById(id)
			return { status: 'success', message: 'Data dihapus' }
		},
		{
			detail: {
				summary: 'Hapus produk pakai GET & selalu 200 OK',
				description:
					'Melakukan operasi destruktif (hapus data) menggunakan metode GET yang seharusnya idempotent & aman, serta tetap mengembalikan status 200 OK meskipun parameter ID tidak valid.'
			}
		}
	)
