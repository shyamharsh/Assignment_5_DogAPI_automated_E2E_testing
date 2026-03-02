import { describe, expect, test, vi } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import *  as dogService from '../services/dogService'


vi.mock('../services/dogService')

const createMockResponse = () => {
    const res: any = {}
    res.status = vi.fn().mockReturnValue(res)
    res.json = vi.fn().mockReturnValue(res)
    return res
}

describe('DogController.getDogImage', () => {
    test('Returns success true with mocked dog data', async () => {
        const req: any = {}
        const res = createMockResponse()

        const mockedPayload = {
            imageUrl: 'https://images.dog.ceo/breeds/husky.jpg',
            status: 'success'
        }

        vi.mocked(dogService.getRandomDogImage)
          .mockResolvedValue(mockedPayload)

        await getDogImage(req, res)
        
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            data: mockedPayload
        })

        expect(dogService.getRandomDogImage).toHaveBeenCalledOnce()
    })
})
