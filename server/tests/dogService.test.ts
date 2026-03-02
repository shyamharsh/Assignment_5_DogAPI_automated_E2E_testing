import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest'
import { getRandomDogImage } from '../services/dogService'


describe('DogService.getRandomImage', () => {

    beforeEach(() => {
        global.fetch = vi.fn()
    })

    afterEach(() => {
        vi.clearAllMocks()
        vi.resetAllMocks()
    })

    test('Returns Valid Random Dog image URL when API call successfully', async () =>{

        const mockedData = {
            message: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
            status: 'success'
        }

        vi.mocked(fetch).mockResolvedValue({
            ok: true,
            json: async () => mockedData                                                        
        } as Response)

        const result = await getRandomDogImage()

        expect(result.imageUrl).toBe(mockedData.message)
        expect(result.status).toBe('success')
        expect(fetch).toHaveBeenCalledOnce()
    })

    test('Throws error when API response is not ok', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: false,
            status: 500
        } as Response)

        await expect(getRandomDogImage()).rejects.toThrow(
            'Failed to fetch dog image: Dog API returned status 500'
        )
    })

    
    
})