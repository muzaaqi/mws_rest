import { Elysia, t } from 'elysia'

const API_SECRET = process.env.API_SECRET

if (!API_SECRET) {
	throw new Error('API_SECRET belum diatur di file .env')
}

export const authPlugin = new Elysia({ name: 'auth' })
	.guard({
		as: 'scoped',
		response: {
			401: t.Object(
				{
					message: t.String()
				},
				{
					examples: [{ message: 'Token tidak valid atau kadaluarsa' }]
				}
			)
		}
	})
	.resolve({ as: 'scoped' }, ({ headers, status }) => {
		if (headers.authorization !== `Bearer ${API_SECRET}`) {
			return status(401, { message: 'Token tidak valid atau kadaluarsa' })
		}

		return {
			client: { platform: 'mobile' }
		}
	})
