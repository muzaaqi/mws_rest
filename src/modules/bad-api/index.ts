import { Elysia } from 'elysia'
import { BadApiService } from './service'

export const badApi = new Elysia({ prefix: '/bad' })
	.guard({
		detail: {
			tags: ['Bad API (Anti-Pattern)']
		}
	})
	.post('/getProducts', async () => {
		const list = await BadApiService.fetchAll()
		return {
			status: 'success',
			total: list.length,
			data: list
		}
	})
	.post('/createProduct', async ({ body }) => {
		const id = await BadApiService.insertNew(body as any)
		return {
			status: 'success',
			inserted_id: id
		}
	})
	.get('/deleteProduct', async ({ query }) => {
		const id = Number(query.id)
		if (!id) {
			return { status: 'error', message: 'ID wajib angka' }
		}

		await BadApiService.removeById(id)
		return { status: 'success', message: 'Data dihapus' }
	})
