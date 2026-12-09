import { mysqlTable, int, varchar, timestamp } from 'drizzle-orm/mysql-core'

export const products = mysqlTable('products', {
	id: int('id').autoincrement().primaryKey(),
	name: varchar('name', { length: 150 }).notNull(),
	price: int('price').notNull(),
	currency: varchar('currency', { length: 10 }).default('IDR').notNull(),
	stock: int('stock').default(0).notNull(),
	updatedAt: timestamp('updated_at').defaultNow().onUpdateNow()
})
