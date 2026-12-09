import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { products } from '@/db/schema'
import type { BadProductPayload } from './model'

export abstract class BadApiService {
	static async fetchAll() {
		return db.select().from(products)
	}

	static async insertNew(payload: BadProductPayload) {
		const [res] = await db.insert(products).values({
			name: String(payload.nama ?? ''),
			price: Number(payload.harga) || 0,
			stock: Number(payload.stok) || 0
		})
		return res.insertId
	}

	static async removeById(id: number) {
		await db.delete(products).where(eq(products.id, id))
	}
}
