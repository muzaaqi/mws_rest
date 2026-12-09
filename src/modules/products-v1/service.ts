import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { products } from '@/db/schema'
import type { CreateProductV1, UpdateProductV1, PatchProductV1 } from './model'

export abstract class ProductV1Service {
	static async getAll(limit: number) {
		return db.select().from(products).limit(limit)
	}

	static async getById(id: number) {
		const [item] = await db.select().from(products).where(eq(products.id, id))
		return item ?? null
	}

	static async create(data: CreateProductV1) {
		const [res] = await db.insert(products).values(data)
		return this.getById(res.insertId)
	}

	static async replace(id: number, data: UpdateProductV1) {
		const existing = await this.getById(id)
		if (!existing) return null

		await db.update(products).set(data).where(eq(products.id, id))
		return this.getById(id)
	}

	static async patch(id: number, data: PatchProductV1) {
		const existing = await this.getById(id)
		if (!existing) return null

		await db.update(products).set(data).where(eq(products.id, id))
		return this.getById(id)
	}

	static async remove(id: number) {
		const [res] = await db.delete(products).where(eq(products.id, id))
		return res.affectedRows > 0
	}
}