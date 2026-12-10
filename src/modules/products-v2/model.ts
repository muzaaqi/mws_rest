import { t } from 'elysia'

export const ProductV2Model = {
	params: t.Object({
		id: t.String({
			pattern: '^-?\\d{1,10}$',
			error: 'Parameter id harus berupa angka',
			examples: ['1']
		})
	}),
	query: t.Object({
		limit: t.Optional(
			t.Number({
				minimum: 1,
				maximum: 50,
				default: 10,
				examples: [10]
			})
		)
	}),
	itemResponse: t.Object(
		{
			id: t.Number({ examples: [1] }),
			name: t.String({ examples: ['Kopi Susu Gula Aren'] }),
			pricing: t.Object({
				amount: t.Number({ examples: [25000] }),
				currency: t.String({ examples: ['IDR'] })
			}),
			availability: t.Object({
				inStock: t.Boolean({ examples: [true] }),
				quantity: t.Number({ examples: [15] })
			})
		},
		{
			examples: [
				{
					id: 1,
					name: 'Kopi Susu Gula Aren',
					pricing: { amount: 25000, currency: 'IDR' },
					availability: { inStock: true, quantity: 15 }
				}
			]
		}
	),
	errorResponse: t.Object(
		{
			message: t.String({ examples: ['Produk tidak ditemukan'] })
		},
		{
			examples: [{ message: 'Produk tidak ditemukan' }]
		}
	),
	validationErrorResponse: t.Object(
		{
			message: t.String({ examples: ['Validasi request gagal'] }),
			errors: t.Array(
				t.Object({
					field: t.String({ examples: ['/id'] }),
					detail: t.String({ examples: ['Expected number'] })
				})
			)
		},
		{
			examples: [
				{
					message: 'Validasi request gagal',
					errors: [{ field: '/id', detail: 'Expected number' }]
				}
			]
		}
	)
}
