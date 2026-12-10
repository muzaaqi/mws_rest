import { t, type UnwrapSchema } from 'elysia'

export const ProductV1Model = {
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
	createBody: t.Object(
		{
			name: t.String({ minLength: 2, examples: ['Kopi Susu Gula Aren'] }),
			price: t.Number({ minimum: 0, examples: [25000] }),
			stock: t.Optional(t.Number({ minimum: 0, default: 0, examples: [15] }))
		},
		{
			examples: [{ name: 'Kopi Susu Gula Aren', price: 25000, stock: 15 }]
		}
	),
	updateBody: t.Object(
		{
			name: t.String({ minLength: 2, examples: ['Kopi Susu Aren Jumbo'] }),
			price: t.Number({ minimum: 0, examples: [30000] }),
			stock: t.Number({ minimum: 0, examples: [20] })
		},
		{
			examples: [{ name: 'Kopi Susu Aren Jumbo', price: 30000, stock: 20 }]
		}
	),
	patchBody: t.Partial(
		t.Object({
			name: t.String({ minLength: 2, examples: ['Kopi Susu Gula Aren'] }),
			price: t.Number({ minimum: 0, examples: [22000] }),
			stock: t.Number({ minimum: 0, examples: [5] })
		}),
		{
			examples: [{ stock: 5 }]
		}
	),
	itemResponse: t.Object(
		{
			id: t.Number({ examples: [1] }),
			name: t.String({ examples: ['Kopi Susu Gula Aren'] }),
			price: t.Number({ examples: [25000] }),
			stock: t.Number({ examples: [15] })
		},
		{
			examples: [{ id: 1, name: 'Kopi Susu Gula Aren', price: 25000, stock: 15 }]
		}
	),
	deleteResponse: t.Object(
		{
			message: t.String({ examples: ['Produk berhasil dihapus'] })
		},
		{
			examples: [{ message: 'Produk berhasil dihapus' }]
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
					field: t.String({ examples: ['/price'] }),
					detail: t.String({ examples: ['Expected number'] })
				})
			)
		},
		{
			examples: [
				{
					message: 'Validasi request gagal',
					errors: [{ field: '/price', detail: 'Expected number' }]
				}
			]
		}
	)
}

export type CreateProductV1 = UnwrapSchema<typeof ProductV1Model.createBody>
export type UpdateProductV1 = UnwrapSchema<typeof ProductV1Model.updateBody>
export type PatchProductV1 = UnwrapSchema<typeof ProductV1Model.patchBody>
