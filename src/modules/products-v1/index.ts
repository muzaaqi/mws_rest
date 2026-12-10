import { Elysia, t } from 'elysia'
import { authPlugin } from '@/utils/auth'
import { ProductV1Model } from './model'
import { ProductV1Service } from './service'

export const productsV1 = new Elysia({ prefix: '/v1/products' })
	.use(authPlugin)
	.guard({
		detail: {
			tags: ['Products v1'],
			security: [{ bearerAuth: [] }]
		}
	})
	.get(
		'/',
		async ({ query, set }) => {
			set.headers['cache-control'] = 'public, max-age=60'
			const items = await ProductV1Service.getAll(query.limit ?? 10)

			return items.map((p) => ({
				id: p.id,
				name: p.name,
				price: p.price,
				stock: p.stock
			}))
		},
		{
			query: ProductV1Model.query,
			response: {
				200: t.Array(ProductV1Model.itemResponse),
				400: ProductV1Model.validationErrorResponse
			},
			detail: {
				summary: 'Ambil daftar produk',
				description:
					'Mengambil seluruh data produk dengan batas limit tertentu. Menyertakan header Cache-Control (max-age=60) untuk menghemat kuota dan baterai perangkat mobile.'
			}
		}
	)
	.get(
		'/:id',
		async ({ params: { id }, status, set }) => {
			const item = await ProductV1Service.getById(Number(id))
			if (!item) return status(404, { message: 'Produk tidak ditemukan' })

			set.headers['cache-control'] = 'public, max-age=60'
			return {
				id: item.id,
				name: item.name,
				price: item.price,
				stock: item.stock
			}
		},
		{
			params: ProductV1Model.params,
			response: {
				200: ProductV1Model.itemResponse,
				400: ProductV1Model.validationErrorResponse,
				404: ProductV1Model.errorResponse
			},
			detail: {
				summary: 'Ambil detail produk berdasarkan ID',
				description:
					'Mengambil satu resource produk berdasarkan parameter ID numerik. Mengembalikan 404 Not Found jika produk tidak ditemukan.'
			}
		}
	)
	.post(
		'/',
		async ({ body, status }) => {
			const created = await ProductV1Service.create(body)
			return status(201, {
				id: created!.id,
				name: created!.name,
				price: created!.price,
				stock: created!.stock
			})
		},
		{
			body: ProductV1Model.createBody,
			response: {
				201: ProductV1Model.itemResponse,
				400: ProductV1Model.validationErrorResponse
			},
			detail: {
				summary: 'Buat produk baru',
				description:
					'Menambahkan produk baru ke database setelah melewati validasi skema body dan mengembalikan HTTP status 201 Created beserta data yang tersimpan.'
			}
		}
	)
	.put(
		'/:id',
		async ({ params: { id }, body, status }) => {
			const updated = await ProductV1Service.replace(Number(id), body)
			if (!updated) return status(404, { message: 'Produk tidak ditemukan' })

			return {
				id: updated.id,
				name: updated.name,
				price: updated.price,
				stock: updated.stock
			}
		},
		{
			params: ProductV1Model.params,
			body: ProductV1Model.updateBody,
			response: {
				200: ProductV1Model.itemResponse,
				400: ProductV1Model.validationErrorResponse,
				404: ProductV1Model.errorResponse
			},
			detail: {
				summary: 'Ganti seluruh data produk (Full Update)',
				description:
					'Mengganti seluruh representasi resource produk yang sudah ada. Seluruh field wajib dikirim ulang dalam request body.'
			}
		}
	)
	.patch(
		'/:id',
		async ({ params: { id }, body, status }) => {
			const updated = await ProductV1Service.patch(Number(id), body)
			if (!updated) return status(404, { message: 'Produk tidak ditemukan' })

			return {
				id: updated.id,
				name: updated.name,
				price: updated.price,
				stock: updated.stock
			}
		},
		{
			params: ProductV1Model.params,
			body: ProductV1Model.patchBody,
			response: {
				200: ProductV1Model.itemResponse,
				400: ProductV1Model.validationErrorResponse,
				404: ProductV1Model.errorResponse
			},
			detail: {
				summary: 'Perbarui sebagian field produk (Partial Update)',
				description:
					'Memperbarui sebagian field saja (misalnya hanya stok atau harga) tanpa mengirim ulang seluruh objek, sangat efisien untuk menghemat bandwidth mobile.'
			}
		}
	)
	.delete(
		'/:id',
		async ({ params: { id }, status }) => {
			const deleted = await ProductV1Service.remove(Number(id))
			if (!deleted) return status(404, { message: 'Produk tidak ditemukan' })

			return { message: 'Produk berhasil dihapus' }
		},
		{
			params: ProductV1Model.params,
			response: {
				200: ProductV1Model.deleteResponse,
				400: ProductV1Model.validationErrorResponse,
				404: ProductV1Model.errorResponse
			},
			detail: {
				summary: 'Hapus produk berdasarkan ID',
				description:
					'Menghapus resource produk dari database secara permanen. Mengembalikan 200 OK jika berhasil atau 404 Not Found jika ID tidak ditemukan.'
			}
		}
	)
