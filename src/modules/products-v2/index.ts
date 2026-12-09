import { Elysia, t } from 'elysia'
import { authPlugin } from '@/utils/auth'
import { ProductV2Model } from './model'
import { ProductV2Service } from './service'

export const productsV2 = new Elysia({ prefix: '/v2/products' })
	.use(authPlugin)
	.guard({
		detail: {
			tags: ['Products v2'],
			security: [{ bearerAuth: [] }]
		}
	})
	.get(
		'/',
		async ({ query, set }) => {
			set.headers['cache-control'] = 'public, max-age=60'
			const items = await ProductV2Service.getAll(query.limit ?? 10)

			return items.map((p) => ({
				id: p.id,
				name: p.name,
				pricing: {
					amount: p.price,
					currency: p.currency
				},
				availability: {
					inStock: p.stock > 0,
					quantity: p.stock
				}
			}))
		},
		{
			query: ProductV2Model.query,
			response: {
				200: t.Array(ProductV2Model.itemResponse),
				400: ProductV2Model.validationErrorResponse
			}
		}
	)
	.get(
		'/:id',
		async ({ params: { id }, status, set }) => {
			const item = await ProductV2Service.getById(id)
			if (!item) return status(404, { message: 'Produk tidak ditemukan' })

			set.headers['cache-control'] = 'public, max-age=60'
			return {
				id: item.id,
				name: item.name,
				pricing: {
					amount: item.price,
					currency: item.currency
				},
				availability: {
					inStock: item.stock > 0,
					quantity: item.stock
				}
			}
		},
		{
			params: ProductV2Model.params,
			response: {
				200: ProductV2Model.itemResponse,
				400: ProductV2Model.validationErrorResponse,
				404: ProductV2Model.errorResponse
			}
		}
	)
