import { Elysia } from 'elysia'
import { openapi } from '@elysiajs/openapi'
import { badApi } from '@/modules/bad-api'
import { productsV1 } from '@/modules/products-v1'
import { productsV2 } from '@/modules/products-v2'

const app = new Elysia()
	.use(
		openapi({
			documentation: {
				info: {
					title: 'Mobile Web Service - REST API Demo',
					version: '1.0.0',
					description: 'Perbandingan Bad API, REST v1, dan REST v2 untuk Aplikasi Mobile'
				},
				tags: [
					{
						name: 'Bad API (Anti-Pattern)',
						description: 'Contoh desain buruk: kata kerja di URL, method salah, tanpa validasi, selalu 200 OK'
					},
					{
						name: 'Products v1',
						description: 'Desain REST standar (CRUD lengkap, status code akurat, cacheable, stateless)'
					},
					{
						name: 'Products v2',
						description: 'Evolusi skema JSON (breaking change) tanpa merusak aplikasi mobile v1'
					}
				],
				components: {
					securitySchemes: {
						bearerAuth: {
							type: 'http',
							scheme: 'bearer'
						}
					}
				}
			}
		})
	)
	.onError(({ code, error, status }) => {
		if (code === 'VALIDATION') {
			return status(400, {
				message: 'Validasi request gagal',
				errors: error.all.map((e) => ({
					field: e.path,
					detail: e.summary
				}))
			})
		}

		if (code === 'NOT_FOUND') {
			return status(404, {
				message: 'Endpoint tidak ditemukan'
			})
		}
	})
	.get('/', () => ({
		service: 'Mobile Web Service - REST API Demo',
		status: 'running'
	}))
	.use(badApi)
	.use(productsV1)
	.use(productsV2)
	.listen(3000)

console.log(`Server berjalan di http://localhost:${app.server?.port}`)
