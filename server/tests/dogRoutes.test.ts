import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest'
import request from 'supertest'
import { app } from '../index'
import * as dogController from '../controllers/dogController'


vi.mock('../controllers/dogController')

describe('Dog routes', () => {

    beforeEach(() => {
        vi.clearAllMocks()
    })

    afterEach(() => {
        vi.resetAllMocks()
    })

    test('Get /api/dogs/random returns mocked dog image', async () => {
        vi.mocked(dogController.getDogImage).mockImplementation(
          async (_req, res) => {
            res.status(200).json({
                success: true,
                data: {
                    imageUrl: 'https://mocked-dogimg-url/dog.jpg',
                    status: 'success'
                }
            })
          }  
        )

        const res = await request(app)
            .get('/api/dogs/random')

        expect(res.status).toBe(200)
        expect(res.body.success).toBe(true)
        expect(res.body.data.imageUrl)
            .toContain('https://mocked-dogimg-url/dog.jpg')
    })

    test('Get /api/dogs/random returns 500 when network fails', async () => {
        vi.mocked(dogController.getDogImage).mockImplementation(
            async(_req, res) =>{
                res.status(500).json({
                  success: false,
                  error: 'Failed to fetch dog image: Network error'  
                })
            }
        )

        const res = await request(app)
          .get('/api/dogs/random')
          
        expect(res.status).toBe(500)
        expect(res.body.error).toBeDefined()
    })
})