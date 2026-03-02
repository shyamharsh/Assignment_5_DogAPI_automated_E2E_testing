import { expect, describe, test } from 'vitest'
import request from 'supertest'
import { app } from '../index'


describe('Random Dog Image API', () => {
    test('GET/api/dogs/random returns dog image', async () => {
        const response = await request(app)
            .get('/api/dogs/random')
            
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('success', true)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data).toHaveProperty('imageUrl')
            
    })
    test('GET/api/dogs/invalid returns error 404', async () => {
        const response = await request(app)
            .get('/api/dogs/invalid')

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty('success', false)
        expect(response.body).toHaveProperty('error')
        expect(response.body.error).toBe('Route not found')
    })
})