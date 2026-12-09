import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { products } from '@/db/schema'

export abstract class ProductV2Service {
	static async getAll(limit: number) {
		return db.select().from(products).limit(limit)
	}

	static async getById(id: number) {
		const [item] = await db.select().from(products).where(eq(products.id, id))
		return item ?? null
	}
}
